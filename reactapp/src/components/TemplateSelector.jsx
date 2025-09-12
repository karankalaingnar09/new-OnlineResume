import React from "react";

const TemplateSelector = ({ template, setTemplate }) => {
  return (
    <div className="template-selector">
      <label>Select Template:</label>
      <select value={template} onChange={(e) => setTemplate(e.target.value)}>
        <option value="simple">Simple</option>
        <option value="modern">Modern</option>
      </select>
    </div>
  );
};

export default TemplateSelector;
