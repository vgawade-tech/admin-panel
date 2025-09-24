// src/pages/EditVisaType.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "../ui/components";

const mockData = [
  { id: 1, name: "Tourist Visa", description: "For tourism purposes", status: "Active" },
  { id: 2, name: "Work Visa", description: "For employment", status: "Inactive" },
  { id: 3, name: "Student Visa", description: "For education abroad", status: "Active" },
];

const EditVisaType = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [visa, setVisa] = useState(null);

  useEffect(() => {
    const foundVisa = mockData.find((v) => v.id === parseInt(id));
    setVisa(foundVisa);
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVisa({ ...visa, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Visa:", visa);
    navigate("/visa"); // back to listing
  };

  if (!visa) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <Card>
        <CardContent>
          <h2 className="text-xl font-bold mb-4">Edit Visa Type</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={visa.name}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            </div>

            <div>
              <label className="block font-medium">Description</label>
              <textarea
                name="description"
                value={visa.description}
                onChange={handleChange}
                className="w-full border rounded p-2"
              />
            </div>

            <div>
              <label className="block font-medium">Status</label>
              <select
                name="status"
                value={visa.status}
                onChange={handleChange}
                className="w-full border rounded p-2"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
              <button
                type="button"
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={() => navigate("/visa")}
              >
                Cancel
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditVisaType;
