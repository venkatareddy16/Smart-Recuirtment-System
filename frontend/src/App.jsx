
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";

import CandidateProfile from "./Components/Candidate/CandidateProfile";
import UpdateProfile from "./Components/Candidate/UpdateProfile";

import MyApplications from "./Components/Applications/MyApplications";
import JobApplicants from "./Components/Applications/JobApplicants";
import ResumeAnalysis from "./Components/Applications/ResumeAnalysis";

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

        {/* Candidate */}
        <Route path="/candprofile" element={<CandidateProfile />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/my-applications" element={<MyApplications />} />

        {/* Candidate Resume Analysis */}
        <Route
          path="/resume-analysis/:applicationId"
          element={<ResumeAnalysis />}
        />

        {/* Recruiter */}
        <Route path="/recruiter/jobs" element={<RecruiterJobs />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/edit-job/:id" element={<EditJob />} />

        <Route
          path="/recruiter/jobs/:jobId/applicants"
          element={<JobApplicants />}
        />

        {/* Recruiter View Resume Analysis */}
        <Route
          path="/recruiter/resume-analysis/:applicationId"
          element={<ResumeAnalysis />}
        />

      </Routes>
    </BrowserRouter>
  );
}
