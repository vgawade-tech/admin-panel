import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Category() {
  const navigate = useNavigate();
  const fixedCode = "CAT0001"; // Fixed code value

  const [formData, setFormData] = useState({
    name: "",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", { code: fixedCode, ...formData });

    // ✅ Redirect to /categories after save
    navigate("/categories");
  };

  return (
    <section className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Document Category</h2>

      <form onSubmit={handleSubmit}>
        {/* Fixed Code (not editable) */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600">Code</label>
          <div className="w-full rounded-md px-3 py-2 bg-gray-100 text-gray-700 font-semibold">
            {fixedCode}
          </div>
        </div>

        {/* Name Field */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter document category name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
            required
          />
        </div>

        {/* Status Dropdown */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Save
        </button>
      </form>
    </section>
  );
}
