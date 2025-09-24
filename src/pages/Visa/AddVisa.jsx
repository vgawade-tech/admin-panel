// AddNew.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Mock visa types for dropdown
const visaTypes = [
  { id: 1, name: "Education / Study" },
  { id: 2, name: "Employment / Work" },
  { id: 3, name: "Dependent" },
  { id: 4, name: "Transit	active" },
  { id: 5, name: "Diplomatic / Official	" },
  { id: 6, name: "Investment / Residency" },

];

const AddNew = () => {
  const navigate = useNavigate();

  const [visaType, setVisaType] = useState("");
  const [code,setCode]=useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");

  const handleSave = () => {
    const data = { visaType, name, description, status };
    console.log("Saved Data:", data);
    alert("Data saved successfully!");
    // navigate back after save (optional)
    // navigate(-1);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded relative">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-blue-600 font-medium hover:underline"
      >
        &larr; Back
      </button>

      <h2 className="text-2xl font-semibold mb-6 text-center">Add New Visa Type</h2>
      
      {/* Visa Type Dropdown */}
      <label className="block mb-2 font-medium">Visa Type</label>
      <select
        value={visaType}
        onChange={(e) => setVisaType(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      >
        <option value="">Select Visa Type</option>
        {visaTypes.map((type) => (
          <option key={type.id} value={type.name}>
            {type.name}
          </option>
        ))}
      </select>
      <label className="block mb-2 font-medium">Code</label>
       <input 
      type="text"
      value={code}
      onChange={(e) => setCode(e.target.value)}
       className="w-full mb-4 p-2 border rounded"
        placeholder="Enter code"
/>
      {/* Name Field */}
      <label className="block mb-2 font-medium">Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
        placeholder="Enter name"
      />

      {/* Description Field */}
      <label className="block mb-2 font-medium">Description*</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
        placeholder="Enter description"
      />

      {/* Status Dropdown */}
      <label className="block mb-2 font-medium">Status</label>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full mb-6 p-2 border rounded"
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        Save
      </button>
    </div>
  );
};

export default AddNew;
