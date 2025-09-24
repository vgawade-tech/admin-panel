import { useState } from "react";

export default function SchemaForm({ schema, onSubmit }) {
  const [formData, setFormData] = useState({});

  if (!schema) return <div className="text-red-500">Schema not found</div>;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = (name, value) => {
    const currentValues = formData[name] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value) // uncheck → remove
      : [...currentValues, value]; // check → add

    setFormData({ ...formData, [name]: newValues });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    if (onSubmit) onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow"
    >
      <h2 className="text-2xl font-bold mb-4">{schema.title}</h2>

      {Object.entries(schema.properties).map(([key, field]) => {
        const ui = field["x-ui"] || {};

        // ✅ Handle checkboxes for arrays
        if (ui.widget === "checkboxes" && field.items?.enum) {
          return (
            <div key={key} className="mb-4">
              <label className="block text-sm font-medium mb-1">
                {field.title}
                {schema.required?.includes(key) && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </label>
              <div className="space-y-2">
                {field.items.enum.map((opt) => (
                  <label key={opt} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name={key}
                      value={opt}
                      checked={(formData[key] || []).includes(opt)}
                      onChange={() => handleCheckboxChange(key, opt)}
                      className="h-4 w-4"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        }

        // ✅ Handle select dropdowns
        if (ui.widget === "select") {
          return (
            <div key={key} className="mb-4">
              <label className="block text-sm font-medium mb-1">
                {field.title}
                {schema.required?.includes(key) && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </label>
              <select
                name={key}
                value={formData[key] || ""}
                onChange={handleChange}
                className={ui.className || "border rounded-md w-full p-2"}
                required={schema.required?.includes(key)}
              >
                <option value="">Select {field.title}</option>
                {field.enum?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        // ✅ Default → text input
        return (
          <div key={key} className="mb-4">
            <label className="block text-sm font-medium mb-1">
              {field.title}
              {schema.required?.includes(key) && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <input
              type={ui.widget || "text"}
              name={key}
              placeholder={ui.placeholder || ""}
              value={formData[key] || ""}
              onChange={handleChange}
              className={ui.className || "border rounded-md w-full p-2"}
              required={schema.required?.includes(key)}
            />
          </div>
        );
      })}

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Save
      </button>
    </form>
  );
}
