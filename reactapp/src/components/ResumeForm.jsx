import React, { useState } from "react";

function ResumeForm({ resumeData, onChange }) {
  const [skillInput, setSkillInput] = useState("");
  const [educationInput, setEducationInput] = useState("");
  const [experienceInput, setExperienceInput] = useState("");

  const addSkill = () => {
    if (skillInput.trim()) {
      onChange("skills", [...resumeData.skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const addEducation = () => {
    if (educationInput.trim()) {
      onChange("education", [...resumeData.education, educationInput.trim()]);
      setEducationInput("");
    }
  };

  const addExperience = () => {
    if (experienceInput.trim()) {
      onChange("experience", [...resumeData.experience, experienceInput.trim()]);
      setExperienceInput("");
    }
  };

  const removeItem = (field, index) => {
    const newArray = resumeData[field].filter((_, i) => i !== index);
    onChange(field, newArray);
  };

  return (
    <div className="resume-form">
      <div className="form-section">
        <h3>Personal Information</h3>
        <div className="form-group">
          <input
            type="text"
            placeholder="Full Name"
            value={resumeData.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={resumeData.email}
            onChange={(e) => onChange("email", e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="Phone"
            value={resumeData.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Professional Summary"
            value={resumeData.summary}
            onChange={(e) => onChange("summary", e.target.value)}
            className="form-textarea"
            rows="4"
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Skills</h3>
        <div className="add-item-group">
          <input
            type="text"
            placeholder="Add Skill"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            className="form-input"
            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          />
          <button type="button" onClick={addSkill} className="add-btn">
            Add
          </button>
        </div>
        <div className="items-list">
          {resumeData.skills.map((skill, index) => (
            <div key={index} className="item-tag">
              {skill}
              <button onClick={() => removeItem('skills', index)} className="remove-btn">×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="form-section">
        <h3>Education</h3>
        <div className="add-item-group">
          <input
            type="text"
            placeholder="Add Education (e.g., BS Computer Science - University Name)"
            value={educationInput}
            onChange={(e) => setEducationInput(e.target.value)}
            className="form-input"
            onKeyPress={(e) => e.key === 'Enter' && addEducation()}
          />
          <button type="button" onClick={addEducation} className="add-btn">
            Add
          </button>
        </div>
        <div className="items-list">
          {resumeData.education.map((edu, index) => (
            <div key={index} className="item-tag">
              {edu}
              <button onClick={() => removeItem('education', index)} className="remove-btn">×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="form-section">
        <h3>Experience</h3>
        <div className="add-item-group">
          <input
            type="text"
            placeholder="Add Experience (e.g., Software Engineer - Company Name)"
            value={experienceInput}
            onChange={(e) => setExperienceInput(e.target.value)}
            className="form-input"
            onKeyPress={(e) => e.key === 'Enter' && addExperience()}
          />
          <button type="button" onClick={addExperience} className="add-btn">
            Add
          </button>
        </div>
        <div className="items-list">
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="item-tag">
              {exp}
              <button onClick={() => removeItem('experience', index)} className="remove-btn">×</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResumeForm;
