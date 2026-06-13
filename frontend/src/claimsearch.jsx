// ...existing code...
import React from "react";
import { useState,useEffect} from "react";
import { Link } from "react-router-dom";
import "./Csearch.css";

function ClaimSearch() {
  const [data,setData]=useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [Providers,setProviders]=useState([]);
  const [Form,setForm]=useState({
    Rendering_Provider:"",
    Startdate:"",
    EndDate:"",
    pcno:"",
    Policy:"",
  })
const reset = () => {
  setForm({
    Rendering_Provider:"",
    Startdate:"",
    EndDate:"",
    pcno:"",
    Policy:"",
  })
}
  const handleChange=(e)=>{
    const {name,value}=e.target;
    setForm(f=>({...f,[name]:value}))
  }
  
  useEffect(()=>{
      fetch("http://localhost:8000/provider_data")
      .then(response=>response.json())
      .then(data=>setProviders(data))
      .catch(error=>console.error("Error fetching provider data:", error));
  },[]);

async function submit(e){
   e.preventDefault();
   const Parms=new URLSearchParams(Form).toString();
  const url=`http://localhost:8000/filter_details?${Parms}`
  try{
    const res=await fetch(url);
    if(res.ok){
      const claims = await res.json();
      setData(claims);
      setHasSearched(true);
    }else{
      alert(res.detail);
    }
  }catch(error){
    console.error(error);
  }
}

  return (
    <div className="page-claims">
      <header className="claims-hero">
        <div className="hero-title">
          <h1>Claims</h1>
          <p>Search, filter and review medical claims</p>
        </div>
      </header>

      <section className="claims-filter">
        <h2 className="filter-title">Filter Claims</h2>
        <form className="filter-grid" >
          <div className="field">
            <label className="field-label">Appointment Provider</label>
            <select className="field-input" name="Rendering_Provider" onChange={handleChange} value={Form.Rendering_Provider}>
              <option value="">Select provider</option>
              {Providers.map((pro)=>(
                <option  key={pro.provider_id} value={pro.Rendering_Provider}>{pro.Rendering_Provider}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field-label">Service Date</label>
            <input className="field-input" name="Startdate" value={Form.Startdate} onChange={handleChange} type="date" />
          </div>

          <div className="field">
            <label className="field-label">From</label>
            <input className="field-input" onChange={handleChange} name="EndDate" value={Form.EndDate} type="date" />
          </div>

          <div className="field">
            <label className="field-label">Claim Status</label>
            <select className="field-input" name="Claimstatus" value={Form.Claimstatus} onChange={handleChange}>
              <option>All</option>
              <option>Finalized</option>
              <option>Pending</option>
              <option>Denied</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label">Patient / Claim #</label>
            <input className="field-input" type="text" name="pcno" value={Form.pcno} onChange={handleChange}  placeholder="Search..." />
          </div>

          <div className="field">
            <label className="field-label">Policy #</label>
            <input className="field-input" type="text" name="Policy" value={Form.Policy} onChange={handleChange} />
          </div>

          <div className="filter-actions">
            <button type="submit" className="btn primary" onClick={submit}>Search</button>
            <button type="button" className="btn ghost" onClick={reset}>Reset</button>
          </div>
        </form>
      </section>

      <section className="claims-table">
        <table>
          <thead>
            <tr>
              <th>Claim</th>
              <th>Service Date</th>
              <th>Payer Group</th>
              <th>Patient</th>
              <th>Status</th>
              <th>Charges</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {/* <tr>
              <td><Link to="/claim/CLM-001">CLM-001</Link></td>
              <td>2025-11-15</td>
              <td>Bluecross</td>
              <td><Link to="/claim/CLM-001">john doe</Link></td>
              <td><span className="badge badge-finalized">Finalized</span></td>
              <td>$500.00</td>
              <td>$0.00</td>
            </tr> */}

           { hasSearched&&data.length === 0 ?(
    <tr className="empty-row">
      <td colSpan="7">No patient available for this search.</td>
    </tr>
  ):(
    data.map((d) => (
      <tr key={d.ClaimID}>
        <td><Link to={`/claimpage/${d.ClaimID}`}>{d.ClaimID}</Link></td>
        <td>{d.DateOfService}</td>
        <td>{d.Payer_Group}</td>
        <td><Link to={`/patientpage/${d.patient_id}`}>{d.Patient_Name}</Link></td>
        <td><span className="badge badge-finalized">Finalized</span></td>
        <td>{d.Charges}</td>
        <td>{d.Balance}</td>
      </tr>
    ))
  )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default ClaimSearch;
