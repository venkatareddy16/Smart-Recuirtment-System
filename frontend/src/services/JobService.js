import api from "./api";

// 1. POST A JOB (Recruiter)
export const createJob = (jobData) => {
  return api.post("/jobs/save", jobData);
};

// 2. GET ALL OPEN JOBS (Public / Candidate)
export const getAllJobs = () => {
  return api.get("/jobs/all");
};

// 3. GET SINGLE JOB DETAILS
export const getJobById = (id) => {
  return api.get(`/jobs/${id}`);
};

// 4. GET JOBS BY RECRUITER
export const getJobsByRecruiter = (recruiterId) => {
  return api.get(`/jobs/recruiter/${recruiterId}`);
};

// 5. UPDATE A JOB (Recruiter)
export const updateJob = (id, jobData) => {
  return api.put(`/jobs/update/${id}`, jobData);
};

// 6. DELETE A JOB (Recruiter)
export const deleteJob = (id) => {
  return api.delete(`/jobs/delete/${id}`);
};