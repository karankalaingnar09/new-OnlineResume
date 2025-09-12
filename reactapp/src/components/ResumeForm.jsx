import React from "react";

function ResumeForm({ resumeData, onChange }) {
  return (
    <form>
      <input
        type="text"
        placeholder="Full Name"
        value={resumeData.fullName}
        onChange={(e) => onChange("fullName", e.target.value)}
      />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={resumeData.email}
        onChange={(e) => onChange("email", e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Phone"
        value={resumeData.phone}
        onChange={(e) => onChange("phone", e.target.value)}
      />
      <br />

      <textarea
        placeholder="Summary"
        value={resumeData.summary}
        onChange={(e) => onChange("summary", e.target.value)}
      />
      <br />

      <textarea
        placeholder="Skills"
        value={resumeData.skills.join("\n")}
        onChange={(e) => onChange("skills", e.target.value.split("\n"))}
      />
      <br />

      <textarea
        placeholder="Education"
        value={resumeData.education.join("\n")}
        onChange={(e) => onChange("education", e.target.value.split("\n"))}
      />
      <br />

      <textarea
        placeholder="Experience"
        value={resumeData.experience.join("\n")}
        onChange={(e) => onChange("experience", e.target.value.split("\n"))}
      />
      <br />
    </form>
  );
}

export default ResumeForm;
