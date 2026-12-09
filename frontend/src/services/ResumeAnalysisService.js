import API from "./api";

// Candidate: Generate AI resume analysis
export const analyzeResume = (applicationId) => {
  return API.post(`/resume-analysis/${applicationId}/analyze`);
};

// Candidate / Recruiter: Get previously saved analysis
export const getResumeAnalysis = (applicationId) => {
  return API.get(`/resume-analysis/${applicationId}`);
};