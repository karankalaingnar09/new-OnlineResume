import React from "react";

const TemplateSelector = ({ selectedTemplate, onTemplateChange }) => {
  const templates = [
    { id: "professional", name: "Professional", color: "#667eea" },
    { id: "modern", name: "Modern", color: "#48bb78" },
    { id: "creative", name: "Creative", color: "#ed8936" },
    { id: "elegant", name: "Elegant", color: "#9f7aea" },
    { id: "minimal", name: "Minimal", color: "#4a5568" }
  ];

  return (
    <div className="template-selector">
      <h3>Choose Template</h3>
      <div className="template-options">
        {templates.map((template) => (
          <button
            key={template.id}
            className={`template-option ${
              selectedTemplate === template.id ? "active" : ""
            }`}
            onClick={() => onTemplateChange(template.id)}
            style={{ borderColor: template.color }}
          >
            <div className="template-preview" style={{ backgroundColor: template.color }}></div>
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
