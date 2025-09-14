import axios from "axios";

const API_URL = "http://localhost:8080/api/resumes";

// Configure axios defaults
axios.defaults.headers.common['Content-Type'] = 'application/json';

export const saveResume = async (resumeData) => {
  try {
    const response = await axios.post(API_URL, resumeData, {
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response;
  } catch (error) {
    if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
      throw new Error('Backend server is not running. Please start the Spring Boot application.');
    }
    console.error('Error saving resume:', error);
    throw error;
  }
};

export const getAllResumes = async () => {
  try {
    const response = await axios.get(API_URL);
    return response;
  } catch (error) {
    console.error('Error fetching resumes:', error);
    throw error;
  }
};

export const getResume = async (resumeId) => {
  try {
    const response = await axios.get(`${API_URL}/${resumeId}`);
    return response;
  } catch (error) {
    console.error('Error fetching resume:', error);
    throw error;
  }
};

export const deleteResume = async (resumeId) => {
  try {
    const response = await axios.delete(`${API_URL}/${resumeId}`);
    return response;
  } catch (error) {
    console.error('Error deleting resume:', error);
    throw error;
  }
};

export const downloadResumePDF = (resumeId) => {
  window.open(`${API_URL}/${resumeId}/pdf`, "_blank");
};
