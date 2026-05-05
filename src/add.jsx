import React from "react";
import { useState,useEffect } from "react";


function Add(){
const [state,setState]=useState(1);
const [providers,setProviders]=useState([]);
const [formData1,setFormData1]=useState({
    Patient_Name:"",
    Patient_DOB:"",
    Patient_Address_Line_1:"",
    Patient_Address_Line_2:"",
    Patient_City:"",
    Patient_State:"",
    Patient_ZIP_Code:"",
    Patient_Phone_No:"",
    Group_No:"",
    Subscriber_No:""
});
const [formData2,setFormData2]=useState({
    Payer_Group:"",
    policy_no:"",
    Payer_Name:"",
    Payer_Address_Line_1:"",
    Payer_Address_Line_2:"",
    Payer_City:"",
    Payer_State:"",
    Payer_ZIP_Code:"",
    Payer_Phone_No:""
});
const [formData3,setFormData3]=useState({
    provider_id:"",
    DateOfService:"",
    Diagnosis1:"",
    Diagnosis2:"",
    Diagnosis3:"",
    CPTCode1:"",
    CPTCode2:"",
    CPTCode3:"",
    TotalAmount:""
});

useEffect(()=>{
    fetch("http://localhost:8000/provider_data")
    .then(response=>response.json())
    .then(data=>setProviders(data))
    .catch(error=>console.error("Error fetching provider data:", error));
},[]);


const handleChange1=(e)=>{
    const{name,value}=e.target;
    setFormData1(prevData=>({...prevData,[name]:value}));
}
const handleChange2=(e)=>{
    const{name,value}=e.target;
    setFormData2(prevData=>({...prevData,[name]:value}));
}

const handleChange3=(e)=>{
    const{name,value}=e.target;
    setFormData3(prevData=>({...prevData,[name]:value}));
}

const next=()=>{setState(s=>s+1)};
const prev=()=>{setState(s=>s-1)};   

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const combinedData = {
      patient_info: formData1,
      insurance_info: formData2,
      claim_details: formData3
    };
    const response = await fetch("http://localhost:8000/submit-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(combinedData)
    });
    const result= await response.json()
    if (response.ok) {
      alert(result.message);
      // Reset forms
    } else {
      alert("error",result.detail);
    }
  } catch (error) {
    console.error("Error:", error); 
  }
};


return(
        <>
        <div className="main">

            {state===1 && (
                <div>
                    <h2 >Patient information</h2>
                     <form className="patient-form">

                    <div className="form-group">
                    <label>Patient Name</label>
                    <input type="text" name="Patient_Name" value={formData1.Patient_Name} onChange={handleChange1} placeholder="Enter patient name" />
                    </div>

                    <div className="form-group">
                    <label>Date of Birth</label>
                    <input type="date" name="Patient_DOB" value={formData1.Patient_DOB} onChange={handleChange1} />
                    </div>

                    <div className="form-group">
                    <label>Address Line 1</label>
                    <input type="text" name="Patient_Address_Line_1" value={formData1.Patient_Address_Line_1} onChange={handleChange1} placeholder="Street address" />
                    </div>

                    <div className="form-group">
                    <label>Address Line 2</label>
                    <input type="text" name="Patient_Address_Line_2" value={formData1.Patient_Address_Line_2} onChange={handleChange1} placeholder="Apt, Suite (optional)" />
                    </div>

                    <div className="form-row">
                    <div className="form-group">
                        <label>City</label>
                        <input type="text" name="Patient_City" value={formData1.Patient_City} onChange={handleChange1} placeholder="City" />
                    </div>

                    <div className="form-group">
                        <label>State</label>
                        <input type="text" name="Patient_State" value={formData1.Patient_State} onChange={handleChange1} placeholder="State"  />
                    </div>

                    <div className="form-group">
                        <label>ZIP Code</label>
                        <input type="text" name="Patient_ZIP_Code" value={formData1.Patient_ZIP_Code} onChange={handleChange1} placeholder="ZIP" />
                    </div>
                    </div>

                    <div className="form-group">
                    <label>Phone Number</label>
                    <input type="text" name="Patient_Phone_No" value={formData1.Patient_Phone_No} onChange={handleChange1} placeholder="(123) 456-7890" />
                    </div>

                    <div className="form-row">
                    <div className="form-group">
                        <label>Group No</label>
                        <input type="text" name="Group_No" value={formData1.Group_No} onChange={handleChange1} placeholder="Insurance Group #" />
                    </div>

                    <div className="form-group">
                        <label>Subscriber No</label>
                        <input type="text" name="Subscriber_No" value={formData1.Subscriber_No} onChange={handleChange1} placeholder="Insurance Subscriber #" />
                    </div>
                    </div>

                    <button type="button" className="next-button" onClick={next}>
                    next
                    </button>

             </form>
                </div>
                
            )}

            {state===2 &&(
                <div className="main2">
                    <div className="provider">
                        <h2 className="h2">select provider</h2>
                        <label>provider</label>
                        <select name="provider_id" value={formData3.provider_id} onChange={handleChange3} id="">
                            <option value="">select a provider</option>
                            {providers.map((pro)=>(
                                <option key={pro.provider_id} value={pro.provider_id}>
                                    {pro.Rendering_Provider}-{pro.Facility_Name}
                                    </option>
                            ))}
                            </select>
                    </div>
    <div className="insurance-form-container">

      <h2 className="form-title">Insurance Information</h2>

      <form className="insurance-form">

        <div className="form-group">
          <label>Payer Group</label>
          <input type="text" name="Payer_Group" value={formData2.Payer_Group} onChange={handleChange2} className="input-field" placeholder="Enter payer group" />
        </div>

        <div className="form-group">
          <label>Policy Number</label>
          <input type="text" name="policy_no" value={formData2.policy_no} onChange={handleChange2} className="input-field" placeholder="Policy #" />
        </div>

        <div className="form-group">
          <label>Payer Name</label>
          <input type="text" name="Payer_Name" value={formData2.Payer_Name} onChange={handleChange2} className="input-field" placeholder="Insurance Company" />
        </div>

        <div className="form-group">
          <label>Address Line 1</label>
          <input type="text" name="Payer_Address_Line_1" value={formData2.Payer_Address_Line_1} onChange={handleChange2} className="input-field" placeholder="Street address" />
        </div>

        <div className="form-group">
          <label>Address Line 2</label>
          <input type="text" name="Payer_Address_Line_2" value={formData2.Payer_Address_Line_2} onChange={handleChange2} className="input-field" placeholder="Unit, Suite (optional)" />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>City</label>
            <input type="text" name="Payer_City" value={formData2.Payer_City} onChange={handleChange2} className="input-field" placeholder="City" />
          </div>

          <div className="form-group">
            <label>State</label>
            <input type="text" name="Payer_State" value={formData2.Payer_State} onChange={handleChange2} className="input-field" maxLength="2" placeholder="State" />
          </div>

          <div className="form-group">
            <label>ZIP Code</label>
            <input type="text" name="Payer_ZIP_Code" value={formData2.Payer_ZIP_Code} onChange={handleChange2} className="input-field" placeholder="ZIP" />
          </div>
        </div>

        <div className="form-group">
          <label>Payer Phone Number</label>
          <input type="text" name="Payer_Phone_No" value={formData2.Payer_Phone_No} onChange={handleChange2} className="input-field" placeholder="(123) 456-7890" />
        </div>
        <div className="s2bt">
            <button type="button" className="prev-btn" onClick={prev}>prev</button>
        <button type="button" className="next-button" onClick={next}>next</button>
        </div>
      </form>

    </div>

                </div>

            )}

            {}{state===3 &&(
                 <div className="claim-form-container">

      <h2 className="form-title">Claim Details</h2>

      <form className="claim-form">

        <div className="form-group">
          <label>Date of Service</label>
          <input type="date" name="DateOfService" value={formData3.DateOfService} onChange={handleChange3} className="input-field" />
        </div>

        <div className="form-group">
          <label>Diagnosis 1</label>
          <input type="text" name="Diagnosis1" value={formData3.Diagnosis1} onChange={handleChange3} className="input-field" placeholder="ICD-10 Code" />
        </div>

        <div className="form-group">
          <label>Diagnosis 2</label>
          <input type="text" name="Diagnosis2" value={formData3.Diagnosis2} onChange={handleChange3} className="input-field" placeholder="Optional" />
        </div>

        <div className="form-group">
          <label>Diagnosis 3</label>
          <input type="text" name="Diagnosis3" value={formData3.Diagnosis3} onChange={handleChange3} className="input-field" placeholder="Optional" />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>CPT Code 1</label>
            <input type="text" name="CPTCode1" value={formData3.CPTCode1} onChange={handleChange3} className="input-field" placeholder="Procedure Code" />
          </div>

          <div className="form-group">
            <label>CPT Code 2</label>
            <input type="text" name="CPTCode2" value={formData3.CPTCode2} onChange={handleChange3} className="input-field" placeholder="Optional" />
          </div>

          <div className="form-group">
            <label>CPT Code 3</label>
            <input type="text" name="CPTCode3" value={formData3.CPTCode3} onChange={handleChange3} className="input-field" placeholder="Optional" />
          </div>
        </div>

        <div className="form-group">
          <label>Total Amount</label>
          <input type="number" name="TotalAmount" value={formData3.TotalAmount} onChange={handleChange3} step="0.01" className="input-field" placeholder="0.00" />
        </div>
        <div className="s2bt">
            <button type="button" className="prev-btn" onClick={prev}>prev</button>
            <button type="submit" className="submit-btn" onClick={handleSubmit}>submit</button>
        </div>
        

      </form>

    </div>
            )}

        </div>
        </>
    );

}

export default Add;