import SchemaForm from "../components/SchemaFome";
import schema from "../schemas/oidcData.json";

// src/pages/IdentityProviderConfig.jsx
import { useState } from "react";
export default function IdentityProviderConfig() {
  if (!schema) {
    return <div>Error: Schema not found</div>;
  }

  const [formData, setFormData] = useState({});

  // Handle changes for all input types
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted config:", formData);
    // You can POST this to backend
  };

  // Render correct input based on widget type
  const renderField = (key, field) => {
    const ui = field["x-ui"] || {};
    const widget = ui.widget || "text";
    const commonProps = {
      name: key,
      value: formData[key] || "",
      onChange: handleChange,
      placeholder: ui.placeholder || "",
      className: ui.className || "border rounded-md w-full p-2",
      required: schema.required?.includes(key),
    };

    switch (widget) {
      case "textarea":
        return <textarea {...commonProps} rows={4} />;
      case "select":
        return (
          <select {...commonProps}>
            <option value="">-- Select --</option>
            {field.enum?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case "checkbox":
        return (
          <input
            type="checkbox"
            name={key}
            checked={!!formData[key]}
            onChange={handleChange}
            className={ui.className || "mr-2"}
          />
        );
      default:
        return <input type={widget} {...commonProps} />;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4">{schema.title}</h2>

      {Object.entries(schema.properties).map(([key, field]) => (
        <div key={key} className="mb-4">
          <label className="block text-sm font-medium mb-1">
            {field.title}
            {schema.required?.includes(key) && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>
          {renderField(key, field)}
        </div>
      ))}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Save
      </button>
    </form>
  );
}
