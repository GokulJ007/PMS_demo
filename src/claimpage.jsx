import React from 'react'
import { useState,useEffect,useRef } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "./Claimpage.css"

function ClaimDetail(){
  const popupRef = useRef(null);
  const popupRefcpt = useRef(null);
  const popupRefedit = useRef(null);
  const popRefeditcpt = useRef(null);
    const[data,setData]=useState({})
    const[ictcodes,setIctcodes]=useState([])
    const[cptcode,setCptcode]=useState([])
    const [newcpt,setNewCpt]=useState('')
    const [newict,setNewIct]=useState('')
    const [editvalue,setEditvalue]=useState('')
    const [editIndex,setEditIndex]=useState(null);
    const [deleteIndex,setDeleteIndex]=useState(null);
    const ICT_fieds=["Diagnosis1","Diagnosis2","Diagnosis3"];
    const CPT_fields=["CPTCode1","CPTCode2","CPTCode3"];
   
    const {id}=useParams();
    const navigate = useNavigate();
    useEffect(()=>{
        fetch(`http://localhost:8000/getClaim/${id}`)
        .then(Response=>Response.json())
        .then(data=>{
          setData(data);
          setIctcodes([data.Diagnosis1, data.Diagnosis2, data.Diagnosis3].filter(Boolean));
          setCptcode([data.CPTCode1, data.CPTCode2, data.CPTCode3].filter(Boolean));
        })
    },[id])
  const togglePopup = () => {
    if(ictcodes.length>=3){
      alert("Maximum of 3 ict codes allowed");
      return;
    }
    popupRef.current.classList.add('visible');
  } 
  const closePopup = () => {
    popupRef.current.classList.remove('visible');
  }
const togglePopupcpt = () => {
    if(cptcode.length>=3){
      alert("Maximum of 3 CPT codes allowed");
      return;
    }
    popupRefcpt.current.classList.add('visible');
  }
  const closePopupcpt = () => {
    popupRefcpt.current.classList.remove('visible');
  }
  const popupeditICT=(idx)=>{
    setEditIndex(idx);
    setEditvalue(ictcodes[idx]);
    popupRefedit.current.classList.add('visible');
  }
const closePopupedit=()=>{
  setEditIndex(null);
  setEditvalue('');
  popupRefedit.current.classList.remove('visible');
}
const popupeditCPT=(idx)=>{
    setEditIndex(idx);
    setEditvalue(cptcode[idx]);
    popRefeditcpt.current.classList.add('visible');
  }

const closecptedit=()=>{
   setEditIndex(null);
  setEditvalue('')
  popRefeditcpt.current.classList.remove('visible');
}


async function editict(){
  if(editIndex === null) return;
  const updated=[...ictcodes];
  updated[editIndex]=editvalue.trim();
  const [Diagnosis1="",Diagnosis2="",Diagnosis3=""]=updated;
  try{
    const res=await fetch(`http://localhost:8000/updateict/${id}`,{
  method:'PUT',
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({Diagnosis1,Diagnosis2,Diagnosis3})
})
if(res.ok){
  alert("ICD code updated successfully");
  setIctcodes(updated);
  setEditvalue('');
  closePopupedit();
   } 
}catch(err){
  alert("Error updating ICD code");
  console.error("Error updating ICD code:", err);
}
}

async function editcpt(){
if(editIndex === null) return;
const updated=[...cptcode];
updated[editIndex]=editvalue.trim();
const [CPTCode1="",CPTCode2="",CPTCode3=""]=updated;
try{
  const res=await fetch(`http://localhost:8000/updateCPT/${id}`,{
    method:'PUT',
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({CPTCode1,CPTCode2, CPTCode3})
  })
  if(res.ok){
    alert("Cpt updated")
    setEditvalue('')
    setCptcode(updated)
    closecptedit()
  }

}catch(err){
  alert("Error updating CPT code");
  console.error("Error updating CPT code:", err);
}
}
  // Adding CPT code function
  async function addcpt() {
    if(newcpt.trim() === '') return;
    const updatedCptCodes = [...cptcode, newcpt.trim()].slice(0, 3);
    const [CPTCode1="",CPTCode2="",CPTCode3=""]=updatedCptCodes; 
    try{
      const res=await fetch(`http://localhost:8000/updateCPT/${id}`,{
        method:'PUT',
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({CPTCode1,CPTCode2, CPTCode3})
      });
      if(res.ok){
        alert("CPT code added successfully");
        setCptcode(updatedCptCodes);
        setNewCpt('');
        closePopupcpt();
      }
    }
  catch(err){
    alert("Error adding CPT code");
    console.error("Error updating CPT codes:", err);
  }
  }

  // Adding ICD code function
  async function addict(){
    if(newict.trim()==='') return;
    const updatedIctCodes = [...ictcodes, newict.trim()].slice(0, 3);
    const [Diagnosis1="",Diagnosis2="",Diagnosis3=""]=updatedIctCodes;
    try{
      const res=await fetch(`http://localhost:8000/updateict/${id}`,{
        method:'PUT',
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({Diagnosis1,Diagnosis2,Diagnosis3})
      });
      if(res.ok){
        alert("ICD code added successfully");
        setIctcodes(updatedIctCodes);
        setNewIct('');
        closePopup();
      }
    }
  catch(err){
    alert("Error adding ICD code");
    console.error("Error updating ICD codes:", err);
  }
}


async function delict(idx){ 
  setDeleteIndex(idx)
  const field=ICT_fieds[idx];
  try{
    const res=await fetch(`http://localhost:8000/deleteICT/${id}/${field}`,{
      method:'DELETE',
    });
    if(res.ok){
      setIctcodes(ict=>ict.filter((_,i)=>i!==idx));
      alert("ICD code deleted successfully");
  } 
}catch(err){
  alert("Error deleting ICD code");
  console.error("Error deleting ICD code:", err);
}
}
// async function delcpt(id){
//   try{
//     const res=await fetch(`http://localhost:8000/deleteCPT/${id}`,{
//       method:'DELETE',
//     });
//     if(res.ok){
//       setCptcode(cpt=>cpt.filter(code=>code.id!==id));
//       alert("CPT code deleted successfully");
//   } 
// }catch(err){
//   alert("Error deleting CPT code");
//   console.error("Error deleting CPT code:", err);
// }
// }
return(
  <>
  <div className='Popupform' ref={popupRef}>
    <div className='addict'>
      <label>ict Code</label>
      <input type="text" name='addict' value={newict} onChange={(e) => setNewIct(e.target.value)} />
      <div className='butt'>
        <button onClick={addict}>Add</button>
      <button onClick={closePopup}>Cancel</button>
      </div>
    </div>
  </div>
  <div className='Popupform' ref={popupRefcpt}>
    <div className='addict'>
      <label>CPT code</label>
      <input type="text" name='addcpt' value={newcpt} onChange={(e) => setNewCpt(e.target.value)} />
      <div className='butt'>
        <button onClick={addcpt}>Add</button>
      <button onClick={closePopupcpt}>Cancel</button>
      </div>
    </div>
  </div>

  {/* edit pop up */}
  <div className='Popupform' ref={popupRefedit}> 
    <div className='editict'>
      <div><h3>Edit your ICT</h3></div>
    <input type="text"  value={editvalue} onChange={(e) => setEditvalue(e.target.value)} />
    <div className='bttt'>
      <button onClick={editict}>save</button>
      <button onClick={closePopupedit}>cancel</button>
    </div>
    </div>
  </div>

  <div className='Popupform' ref={popRefeditcpt}> 
    <div className='editict'>
      <div><h3>Edit your CPT</h3></div>
    <input type="text"  value={editvalue} onChange={(e) => setEditvalue(e.target.value)} />
    <div className='bttt'>
      <button onClick={editcpt}>save</button>
      <button onClick={closecptedit}>cancel</button>
    </div>
    </div>
  </div>



<div className="claim-page">

  {/* Header */}
  <header className="claims-hero">
    <div className="hero-title">
      <h1>Claim Details</h1>
      <p>Review patient, service, billing and status information</p>
    </div>
  </header>

  {/* Navigation Bar */}
  <div className="claimnav">
    <div className="claimid">
      <button className="back-btn" onClick={()=>navigate(-1)}>
        <FontAwesomeIcon icon={faArrowLeft} />
      </button>
      <h2>Claim #{id}</h2>
    </div>

    <div className="claimd" >
      <p>{data.Patient_Name}</p>
      <h1>.</h1>
      <p>{data.Patient_DOB}</p>
      <h1>.</h1>
      <p>ACC No: {data.patient_id}</p>
    </div>
  </div>

  {/* Claim Overview Section */}
  <section className="claims-filter">
    <h2 className="filter-title">Claim Overview</h2>

    <div className="detail-grid">

      <div className="detail-item">
        <label>Claim No</label>
        <p>{id}</p>
      </div>

      <div className="detail-item">
        <label>Service Date</label>
        <p>{data.DateOfService}</p>
      </div>

      <div className="detail-item">
        <label>Claim Date</label>
        <p>{data.ClaimDate}</p>
      </div>

      <div className="detail-item">
        <label>Appt Facility</label>
        <p>{data.Facility_Name}</p>
      </div>

      <div className="detail-item">
        <label>Rendering Provider</label>
        <p>{data.Rendering_Provider}</p>
      </div>

      <div className="detail-item">
        <label>Referring Provider</label>
        <p>{data.Referring_Provider}</p>
      </div>

      <div className="detail-item">
        <label>Claim Status</label>
        <p><span className="badge badge-finalized">Finalized</span></p>
      </div>

    </div>
  </section>


 {/* ICD Codes Section */}
<section className="claims-table">
  <div className="section-header">
    <h2 className="filter-title">ICD Codes</h2>
    <button className="table-add-btn" onClick={togglePopup}>+ Add ICD</button>
  </div>

  <table>
    <thead>
      <tr>
        <th>ICD Code</th>
        <th>Description</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
  {ictcodes.length > 0 ? (
    ictcodes.map((code, idx) => (
      <tr key={idx}>
        <td>{code}</td>
        <td>Description</td>
        <td className="table-actions">
          <button className="table-btn btn-edit" onClick={() => popupeditICT(idx)}>Edit</button>
          <button className="table-btn btn-delete" onClick={()=>delict(idx)}>Delete</button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="3" style={{ textAlign: "center", color: "#999" }}>
        No ICD codes
      </td>
    </tr>
  )}
</tbody>
  </table>
</section>
{/* Insurance Section */}
<section className="claims-table">
  <h2 className="filter-title">Insurance Information</h2>

  <table>
    <thead>
      <tr>
        <th>Payer Group</th>
        <th>Policy Number</th>
        <th>Insurance ID</th>
        <th>Plan Type</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>{data.Payer_Group}</td>
        <td>{data.policy_no}</td>
        <td>{data.insurance_id}</td>
        <td>Primary</td>
      </tr>
    </tbody>
  </table>
</section>


{/* CPT Codes Section */}
<section className="claims-table">
  <div className="section-header">
    <h2 className="filter-title">CPT / HCPCS Codes</h2>
    <button className="table-add-btn" onClick={togglePopupcpt}>+ Add CPT</button>
  </div>

  <table>
    <thead>
      <tr>
        <th>Code</th>
        <th>POS</th>
        <th>Units</th>
        <th>Billed Fee</th>
        <th>Actions</th>
      </tr>
    </thead>

<tbody>
  {cptcode.length > 0 ? (
    cptcode.map((code, idx) => (
      <tr key={idx}>
        <td>{code}</td>
        <td>-</td>
        <td>1</td>
        <td>{data.Charges ? `$${data.Charges}` : ""}</td>
        <td className="table-actions">
          <button className="table-btn btn-edit" onClick={() => popupeditCPT(idx)}>Edit</button>
          <button className="table-btn btn-delete" >Delete</button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="5" style={{ textAlign: "center", color: "#999" }}>
        No CPT codes
      </td>
    </tr>
  )}
</tbody>
  </table>
</section>


  {/* Totals Section */}
  <section className="claims-table">
    <h2 className="filter-title">Totals</h2>
    <div className="totals-grid">

      <div className="total-box">
        <label>Charges</label>
        <p>{data.Charges}</p>
      </div>

      <div className="total-box">
        <label>Payments / Adj</label>
        <p>12$</p>
      </div>

      <div className="total-box">
        <label>Balance</label>
        <p>{data.Balance}</p>
      </div>

    </div>
    <div className='btss'>
        <button className='cbt'>ok</button>
    <button className='obt'>cancel</button>
    </div>
  </section>

</div>
  </>

)

}

export default ClaimDetail;