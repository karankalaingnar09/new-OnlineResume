import React from "react";

function ResumePreview({ resumeData }) {
  return (
    <div>
      <h2>Preview</h2>
      <p><strong>{resumeData.fullName || "Full Name"}</strong></p>
      <p>{resumeData.email || "Email"}</p>
      <p>{resumeData.phone || "Phone"}</p>
      <p>{resumeData.summary || "Summary"}</p>

      <h3>Skills</h3>
      <ul>
        {resumeData.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <h3>Education</h3>
      <ul>
        {resumeData.education.map((edu, index) => (
          <li key={index}>{edu}</li>
        ))}
      </ul>

      <h3>Experience</h3>
      <ul>
        {resumeData.experience.map((exp, index) => (
          <li key={index}>{exp}</li>
        ))}
      </ul>
    </div>
  );
}

export default ResumePreview;
