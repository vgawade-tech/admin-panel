import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const UploadDocument = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "Identity",
    status: "Active",
  });

  // Handle input/select changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", form); 
    navigate("/ManageDocument");
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        className="bg-white p-6 rounded-md shadow-md w-full max-w-md flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        {/* Back button and Title inline */}
        <div className="flex items-center justify-baseline">
          <button
            type="button"
            onClick={() => navigate("/ManageDocument")}
            className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 "
          >
            Back
          </button>
          <h2 className="text-xl font-semibold mb-0 ml-2 ">Upload Document</h2>
        </div>

        {/* Name Field */}
        <label className="flex flex-col">
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter document name"
            className="border px-3 py-2 rounded-md mt-1"
            required
          />
        </label>

        {/* Category Field */}
        <label className="flex flex-col">
          Category
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border px-3 py-2 rounded-md mt-1"
          >
            <option value="Identity">Identity</option>
            <option value="Financial">Financial</option>
            <option value="Address">Address</option>
            <option value="Academic">Academic</option>
            <option value="Employment">Employment</option>
            <option value="Legal & Immigration">Legal & Immigration</option>
            <option value="Miscellaneous">Miscellaneous</option>
            <option value="Passport">Passport</option>
            <option value="Travel">Travel</option>
            <option value="Visa Supporting Document">Visa Supporting Document</option>
          </select>
        </label>

        {/* Status Field */}
        <label className="flex flex-col">
          Status
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded-md mt-1"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>

        {/* Submit Button at bottom-right */}
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadDocument;
