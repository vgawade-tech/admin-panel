import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddType = () => {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState("active");

  const handleSave = (e) => {
    e.preventDefault();

    if (!code || !name) {
      alert("Please fill in all fields!");
      return;
    }

    const newType = { code, name, status };
    console.log("Saved Type:", newType);

    // Redirect back to previous screen
    navigate(-1);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="bg-white shadow-md rounded-lg p-9 w-110 h-130">
        {/* Top Bar with Back Button */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:text-blue-800 font-medium mr-4"
          >
            &larr; Back
          </button>
          <h1 className="text-2xl font-bold">Lookup Type</h1>
        </div>

        {/* Form */}
        <form className="flex flex-col space-y-4" onSubmit={handleSave}>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1 ">Code</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded px-3 py-2 "
              placeholder="Enter code"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded px-3 py-2"
              placeholder="Enter name"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded px-3 py-2"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="mt-4 w-full bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddType;
