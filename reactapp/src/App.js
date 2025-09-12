import React, { useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import { saveResume, downloadResumePDF } from "./api";

function App() {
const [resumeData, setResumeData] = useState({
fullName: "",
email: "",
phone: "",
summary: "",
skills: [],
education: [],
experience: []
});
const [resumeId, setResumeId] = useState(null);

const handleChange = (field, value) => {
setResumeData((prev) => ({ ...prev, [field]: value }));
};

const handleSave = async () => {
try {
const response = await saveResume(resumeData);
setResumeId(response.data.id);
alert("Resume saved successfully!");
} catch (err) {
alert("Failed to save resume.");
}
};

const handleDownload = () => {
if (!resumeId) {
alert("Please save the resume before downloading.");
return;
}
downloadResumePDF(resumeId);
};

return (
<div>
<h1>Online Resume Builder</h1>

<div style={{ display: "flex", gap: "20px" }}>
<ResumeForm resumeData={resumeData} onChange={handleChange} />
<ResumePreview resumeData={resumeData} />
</div>

<div style={{ marginTop: "20px" }}>
<button onClick={handleSave}>Save Resume</button>
<button onClick={handleDownload} style={{ marginLeft: "10px" }}>
Download PDF
</button>
</div>
</div>
);
}

export default App;