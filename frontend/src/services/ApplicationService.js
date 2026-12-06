import api from "./api";

// 1. APPLY FOR A JOB (Candidate - multipart/form-data)
export const applyForJob = (jobId, userId, file, coverNote) => {
  const formData = new FormData();
  formData.append("userId", userId);
  if (file) formData.append("file", file);
  if (coverNote) formData.append("coverNote", coverNote);

  return api.post(`/applications/apply/${jobId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// 2. GET CANDIDATE'S APPLICATIONS (Candidate)
export const getCandidateApplications = (userId) => {
  return api.get(`/applications/candidate/${userId}`);
};

// 3. EDIT APPLICATION (Candidate - coverNote & optional new PDF)
export const updateApplication = (id, file, coverNote) => {
  const formData = new FormData();
  if (file) formData.append("file", file);
  if (coverNote !== undefined) formData.append("coverNote", coverNote);

  return api.put(`/applications/update/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// 4. DELETE / WITHDRAW APPLICATION (Candidate)
export const deleteApplication = (id) => {
  return api.delete(`/applications/delete/${id}`);
};

// 5. GET ALL APPLICANTS FOR A JOB (Recruiter)
export const getJobApplications = (jobId) => {
  return api.get(`/applications/job/${jobId}`);
};

// 6. UPDATE APPLICATION STATUS (Recruiter - PATCH)
export const updateApplicationStatus = (id, status) => {
  return api.patch(`/applications/${id}/status`, null, {
    params: { status },
  });
};

// 7. GET SINGLE APPLICATION BY ID
export const getApplicationById = (id) => {
  return api.get(`/applications/${id}`);
};