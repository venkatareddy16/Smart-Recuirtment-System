import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import CandidateProfile from "./Components/Candidate/CandidateProfile";
import UpdateProfile from "./Components/Candidate/UpdateProfile";
import RecruiterJobs from "./Components/Jobs/RecruiterJobs";
import PostJob from "./Components/Jobs/PostJob";
import EditJob from "./Components/Jobs/EditJob";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home & Auth */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Candidate (Includes All Jobs, Job Details Modal & Recruiter Filter) */}
        <Route path="/candprofile" element={<CandidateProfile />} />
        <Route path="/update-profile" element={<UpdateProfile />} />

        {/* Recruiter */}
        <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/edit-job/:id" element={<EditJob />} />
      </Routes>
    </BrowserRouter>
  );
}