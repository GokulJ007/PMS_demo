import pymysql
import pymysql.cursors
from fastapi import FastAPI,HTTPException,Path,Query
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from datetime import date, datetime
import os
import traceback
from dotenv import load_dotenv
load_dotenv()
app = FastAPI()

def DBConnection():
    try:
        connection = pymysql.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", "password"),
            database=os.getenv("DB_NAME", "pms_data"),
            port=int(os.getenv("DB_PORT", 3030)),
            cursorclass=pymysql.cursors.DictCursor
        )
        return connection
    except pymysql.MySQLError as e:
        raise HTTPException(status_code=500, detail=f"Database connection error: {str(e)}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 👈 Allow all origins (good for local dev)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}


class PatientInfo(BaseModel):
    Patient_Name: str
    Patient_DOB: str
    Patient_Address_Line_1: str
    Patient_Address_Line_2: str
    Patient_City: str
    Patient_State: str
    Patient_ZIP_Code: str
    Patient_Phone_No: str
    Group_No: str
    Subscriber_No: str

class InsuranceInfo(BaseModel):
    Payer_Group: str
    policy_no: str
    Payer_Name: str
    Payer_Address_Line_1: str
    Payer_Address_Line_2: str 
    Payer_City: str
    Payer_State: str
    Payer_ZIP_Code: str
    Payer_Phone_No: str

class ClaimDetails(BaseModel):
    provider_id: int 
    DateOfService: str
    AgingDays: int
    Diagnosis1: str 
    Diagnosis2: str | None = None
    Diagnosis3: str | None = None
    CPTCode1: str
    CPTCode2: str  | None = None
    CPTCode3: str  | None = None
    TotalAmount: float
    Aging:int

class CombinedData(BaseModel):
    patient_info: PatientInfo
    insurance_info: InsuranceInfo
    claim_details: ClaimDetails

def generate_id(num):
    return f"FC000{num}"

def Agingdays(age):
    leapyear=age/4
    days=age*365+leapyear
    return int(days)

def generate_age(dob):
    arr=dob.split("-")
    birth_year=int(arr[0])
    birth_month=int(arr[1])
    birth_day=int(arr[2])
    curdate=datetime.now()
    age=curdate.year - birth_year
    if(curdate.month < birth_month or (curdate.month == birth_month and curdate.day < birth_day)):
        age -= 1
    return age



@app.get("/provider_data")
def data():
    try:
        connection = DBConnection()
        cursor=connection.cursor()
        cursor.execute("SELECT * FROM provider_details")
        result=cursor.fetchall()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/submit-data")
def submit_data(data: CombinedData):
    try:
        connection = DBConnection()
        cursor = connection.cursor()

        cursor.execute("""
            SELECT * FROM patient_detail
            WHERE Patient_Phone_No=%s
        """, (data.patient_info.Patient_Phone_No,))

        existing_patient = cursor.fetchone()


        if existing_patient:
            patient_id = existing_patient["patient_id"]

            cursor.execute("""
                UPDATE patient_detail
                SET Patient_Address_Line_1=%s,
                    Patient_Address_Line_2=%s,
                    Patient_City=%s,
                    Patient_State=%s,
                    Patient_ZIP_Code=%s,
                    Group_No=%s,
                    Subscriber_No=%s
                WHERE patient_id=%s
            """, (
                data.patient_info.Patient_Address_Line_1,
                data.patient_info.Patient_Address_Line_2,
                data.patient_info.Patient_City,
                data.patient_info.Patient_State,
                data.patient_info.Patient_ZIP_Code,
                data.patient_info.Group_No,
                data.patient_info.Subscriber_No,
                patient_id
            ))
        else:
            cursor.execute("""
                INSERT INTO patient_detail (
                    Patient_Name, Patient_DOB, Patient_Address_Line_1,
                    Patient_Address_Line_2, Patient_City, Patient_State,
                    Patient_ZIP_Code, Patient_Phone_No, Group_No, Subscriber_No
                )
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
            """, (
                data.patient_info.Patient_Name,
                data.patient_info.Patient_DOB,
                data.patient_info.Patient_Address_Line_1,
                data.patient_info.Patient_Address_Line_2,
                data.patient_info.Patient_City,
                data.patient_info.Patient_State,
                data.patient_info.Patient_ZIP_Code,
                data.patient_info.Patient_Phone_No,
                data.patient_info.Group_No,
                data.patient_info.Subscriber_No
            ))

            internal_id = cursor.lastrowid
            patient_id = generate_id(internal_id)

            cursor.execute("""
                UPDATE patient_detail
                SET patient_id=%s
                WHERE internal_id=%s
            """, (patient_id, internal_id))


        cursor.execute("""
            SELECT insurance_id FROM insurance_details
            WHERE policy_no=%s AND patient_id=%s AND Payer_Name=%s
        """, (
            data.insurance_info.policy_no,
            patient_id,
            data.insurance_info.Payer_Name
        ))

        existing_insurance = cursor.fetchone()

        if existing_insurance:
            insurance_id = existing_insurance["insurance_id"]
        else:
            cursor.execute("""
                INSERT INTO insurance_details(
                    patient_id, Payer_Group, policy_no, Payer_Name,
                    Payer_Address_Line_1, Payer_Address_Line_2,
                    Payer_City, Payer_State, Payer_ZIP_Code, Payer_Phone_No
                )
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
            """, (
                patient_id,
                data.insurance_info.Payer_Group,
                data.insurance_info.policy_no,
                data.insurance_info.Payer_Name,
                data.insurance_info.Payer_Address_Line_1,
                data.insurance_info.Payer_Address_Line_2,
                data.insurance_info.Payer_City,
                data.insurance_info.Payer_State,
                data.insurance_info.Payer_ZIP_Code,
                data.insurance_info.Payer_Phone_No
            ))

            insurance_id = cursor.lastrowid

        dos = datetime.strptime(data.claim_details.DateOfService, "%Y-%m-%d").date()
        today = date.today()
        aging_days = (today - dos).days
        age=generate_age(data.patient_info.Patient_DOB)

        cursor.execute("""
            INSERT INTO ClaimDetails(
                patient_id, insurance_id, provider_id,
                DateOfService, AgingDays,
                Diagnosis1, Diagnosis2, Diagnosis3,
                CPTCode1, CPTCode2, CPTCode3,
                TotalAmount, ClaimDate, ServiceDate,
                Charges, Balance, Aging
            )
            VALUES (%s,%s,%s,%s,%s,
                    %s,%s,%s,
                    %s,%s,%s,
                    %s,%s,%s,
                    %s,%s,%s)
        """, (
            patient_id,
            insurance_id,
            data.claim_details.provider_id,
            dos,
            aging_days,
            data.claim_details.Diagnosis1,
            data.claim_details.Diagnosis2,
            data.claim_details.Diagnosis3,
            data.claim_details.CPTCode1,
            data.claim_details.CPTCode2,
            data.claim_details.CPTCode3,
            data.claim_details.TotalAmount,
            today,
            dos,
            data.claim_details.TotalAmount,
            data.claim_details.TotalAmount,
            age
        ))

        connection.commit()
        return {"message": "claim submitted", "patient_id": patient_id,"age":age}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/filter_details")
def filter_details(
    Rendering_Provider: str | None = Query(None), 
    Startdate: str | None = Query(None),
    EndDate: str | None = Query(None),
    pcno: str | None = Query(None),
    Policy: str | None = Query(None),):

    try:
        connection=DBConnection()
        cursor=connection.cursor()

        query="""SELECT
            p.patient_id,
            c.ClaimID,
            c.DateOfService,
            i.Payer_Group,
            p.Patient_Name,
            c.Charges,
            c.Balance
        FROM claimdetails c
        JOIN patient_detail p 
            ON p.patient_id = c.patient_id
        JOIN insurance_details i 
            ON i.insurance_id = c.insurance_id
        JOIN provider_details pr 
            ON pr.provider_id = c.provider_id
        WHERE 1 = 1
        """
        parms=[]
        if Rendering_Provider:
            query+=" and pr.Rendering_Provider=%s"
            parms.append(Rendering_Provider)
        if Startdate and EndDate:
            query+= " and c.DateOfService between %s and %s"
            parms.append(Startdate)
            parms.append(EndDate)
        if pcno:
            if pcno[0]=='F':
                query+= " and p.patient_id=%s"
                parms.append(pcno)
            else:
                query+= " and c.ClaimID=%s"
                parms.append(pcno)
        if Policy:
            query+=" and i.policy_no=%s"
            parms.append(Policy)
        cursor.execute(query,parms)
        result=cursor.fetchall()
        return result
    except Exception as e:
        raise HTTPException(status_code=500,detail=str(e))

@app.get("/getClaim/{id}")
def getClaim(id:int):
    try:
        connection=DBConnection()
        cursor=connection.cursor()
        query="""
        select c.*,
        p.Patient_Name,
        p.Patient_DOB,
        pr.Facility_Name,
        pr.Rendering_Provider,
        pr.Referring_Provider,
        i.Payer_Group,
        i.policy_no
        from claimdetails c 
        join patient_detail p on p.patient_id=c.patient_id
        join provider_details pr on pr.provider_id=c.provider_id
        join insurance_details i on i.insurance_id=c.insurance_id
        where c.ClaimID=%s    
        """
        cursor.execute(query,(id,))
        result=cursor.fetchone()
        return result
    except Exception as e:
        raise HTTPException(status_code=500,detail=str(e))

class CPTUpdate(BaseModel):
    CPTCode1:str 
    CPTCode2:str
    CPTCode3:str
@app.put("/updateCPT/{id}")
def updateCPT(id:int, cpt_update:CPTUpdate):
    try:
        connection=DBConnection()
        cursor=connection.cursor()
        query="""
        update claimdetails
        set CPTCode1=%s,
            CPTCode2=%s,
            CPTCode3=%s
        where ClaimID=%s
        """
        cursor.execute(query,(
            cpt_update.CPTCode1,
            cpt_update.CPTCode2,
            cpt_update.CPTCode3,
            id
        ))
        connection.commit()
        return {"message": "CPT codes updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class ICTUpdate(BaseModel):
    Diagnosis1:str 
    Diagnosis2:str
    Diagnosis3:str
@app.put("/updateict/{id}")
def updateict(id:int, ict_update:ICTUpdate):
    try:
        connection=DBConnection()
        cursor=connection.cursor()
        query="""
        update claimdetails
        set Diagnosis1=%s,
            Diagnosis2=%s,
            Diagnosis3=%s
        where ClaimID=%s
        """
        cursor.execute(query,(
            ict_update.Diagnosis1,
            ict_update.Diagnosis2,
            ict_update.Diagnosis3,
            id
        ))
        connection.commit()
        return {"message": "ICT codes updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/deleteICT/{id}/{field}")
def deleteICT(id:int,field:str=Path(...)):
    try:
        connection=DBConnection()
        cursor=connection.cursor()
        if field not in ["Diagnosis1","Diagnosis2","Diagnosis3"]:
            raise HTTPException(status_code=400,detail="Invalid field name")
        query=f"""
        update claimdetails
        set {field}=NULL
        where ClaimID=%s
        """
        cursor.execute(query,(id,))
        connection.commit()
        return {"message": f"{field} deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
