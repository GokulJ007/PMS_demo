import React from 'react'
import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Add from './add.jsx'
import ClaimSearch from './claimsearch.jsx'
import ClaimDetail from './claimpage.jsx'
import PateintPage from './Patientpage.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <nav className='nav'>
        <Link to="/">add patient</Link>
        <Link to="/claimsearch">searchclaim</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Add/>} />
        <Route path="/claimsearch" element={<ClaimSearch/>} />
        <Route path="/claimpage/:id" element={<ClaimDetail/>} />
        <Route path="/patientpage/:id" element={<PateintPage/>} />
      </Routes>
    </Router>
  )
}

export default App
