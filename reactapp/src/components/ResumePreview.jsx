import React from "react";

function ResumePreview({ resumeData, template = "professional" }) {
  return (
    <div className={`resume-preview ${template}-template`}>
      <div className="preview-header">
        <h2 className="preview-name">{resumeData.fullName || "Your Name"}</h2>
        <div className="preview-contact">
          <span>{resumeData.email || "your.email@example.com"}</span>
          <span className="separator">|</span>
          <span>{resumeData.phone || "123-456-7890"}</span>
        </div>
      </div>

      {resumeData.summary && (
        <div className="preview-section">
          <h3 className="section-title">Professional Summary</h3>
          <p className="summary-text">{resumeData.summary}</p>
        </div>
      )}

      {resumeData.skills.length > 0 && (
        <div className="preview-section">
          <h3 className="section-title">Skills</h3>
          <div className="skills-container">
            {resumeData.skills.map((skill, i) => (
              <span className="skill-tag" key={i}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {resumeData.experience.length > 0 && (
        <div className="preview-section">
          <h3 className="section-title">Experience</h3>
          <div className="experience-list">
            {resumeData.experience.map((exp, i) => (
              <div className="experience-item" key={i}>
                {exp}
              </div>
            ))}
          </div>
        </div>
      )}

      {resumeData.education.length > 0 && (
        <div className="preview-section">
          <h3 className="section-title">Education</h3>
          <div className="education-list">
            {resumeData.education.map((edu, i) => (
              <div className="education-item" key={i}>
                {edu}
              </div>
            ))}
          </div>
        </div>
      )}

      {!resumeData.fullName && !resumeData.summary && resumeData.skills.length === 0 && (
        <div className="empty-preview">
          <p>Start filling out the form to see your resume preview</p>
        </div>
      )}
    </div>
  );
}

export default ResumePreview;
