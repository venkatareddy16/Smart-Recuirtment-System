import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Login from './Components/Auth/Login';
import Register from './Components/Auth/Register';
import CandidateProfile from './Components/Candidate/CandidateProfile';
import UpdateProfile from './Components/Candidate/UpdateProfile'; // <-- Import here

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/candprofile" element={<CandidateProfile />} />
        <Route path="/update-profile" element={<UpdateProfile />} /> {/* <-- Added here! */}
      </Routes>
    </BrowserRouter>
  );
}