import axios from "axios";

const API_URL = "/api/resumes";

export const saveResume = async (resumeData) => {
  return await axios.post(API_URL, resumeData);
};

export const downloadResumePDF = async (id) => {
  // For tests, we’ll just simulate download
  alert(`Downloading resume with id: ${id}`);
  // In real app: axios.get(`${API_URL}/${id}/pdf`, { responseType: 'blob' })
};
