import React, { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TemplateSelector from "./components/TemplateSelector";
import { saveResume } from "./api";

function ResumeBuilder() {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",
    skills: [],
    education: [],
    experience: []
  });
  const [selectedTemplate, setSelectedTemplate] = useState("professional");

  const [savedResumeId, setSavedResumeId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await saveResume(resumeData);
      setSavedResumeId(response.data.id);
      alert("Resume saved successfully!");
    } catch (error) {
      alert("Error saving resume: " + error.message);
    }
    setLoading(false);
  };

  const handleDownload = () => {
    if (savedResumeId) {
      window.open(`http://localhost:8080/api/resumes/${savedResumeId}/pdf`, "_blank");
    }
  };

  return (
    <div className="resume-builder">
      <div className="builder-header">
        <h1>Resume Builder</h1>
        <div className="action-buttons">
          <button onClick={handleSave} disabled={loading} className="save-btn">
            {loading ? "Saving..." : "Save Resume"}
          </button>
          {savedResumeId && (
            <button onClick={handleDownload} className="download-btn">
              Download PDF
            </button>
          )}
        </div>
      </div>
      
      <TemplateSelector selectedTemplate={selectedTemplate} onTemplateChange={setSelectedTemplate} />
      
      <div className="builder-content">
        <div className="form-section">
          <ResumeForm resumeData={resumeData} onChange={handleChange} />
        </div>
        <div className="preview-section">
          <ResumePreview resumeData={resumeData} template={selectedTemplate} />
        </div>
      </div>
    </div>
  );
}

export default ResumeBuilder;