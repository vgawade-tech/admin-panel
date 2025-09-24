import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VacProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { vac } = location.state || {}; // 👈 get full object safely

  // Initialize formData with default values
  const [formData, setFormData] = useState({
    name: "",
    type: "VAC",
    status: "Active",
    country: "",
    state: "",
    city: "",
    pincode: "",
    address_line1: "",
    address_line2: "",
    mapUrl: "",
    latitude: "",
    longitude: "",
  });

  // 👇 Pre-fill form when vac is available
  useEffect(() => {
    if (vac) {
      setFormData((prev) => ({
        ...prev,
        ...vac, // merge vac data into formData
      }));
    }
  }, [vac]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    console.log("Saved data:", formData);
  };

  return (
    <div className="h-screen flex flex-col ml-30">
      {/* Header */}
      <div className="flex justify-between items-center p-4 sticky top-0  ">
        <button
          className="px-4 py-2 rounded-md bg-gray-200 ml-55 hover:bg-gray-300"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
        <div className="flex flex-col pb-5">
          <h1 className="text-2xl font-bold mr-190 ">VAC Management</h1>
          {/* 👇 Show VAC Name + Type */}
          {formData.name && (
            <p className="text-gray-600 text-sm">
              {formData.name} ({formData.type})
            </p>
          )}
        </div>
        <h2 className="text-2xl"> </h2>
      </div>

      {/* Form (scrollable) */}
      <div className="flex-1 overflow-y-auto p-6">
        <form className="max-w-2xl mx-auto space-y-4">
          {/* Name */}
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter VAC name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Type */}
          <div>
            <label className="block mb-1 font-medium">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="VAC">VAC</option>
              <option value="EMBC">EMBC</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block mb-1 font-medium">Status</label>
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

          {/* Country */}
          <div>
            <label className="block mb-1 font-medium">Country</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            >
              <option value="">Select country</option>
              <option>India</option>
              <option>USA</option>
              <option>Philippines</option>
            </select>
          </div>

          {/* State */}
          <div>
            <label className="block mb-1 font-medium">State</label>
            <input
              name="state"
              type="text"
              placeholder="Enter state"
              value={formData.state}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* City */}
          <div>
            <label className="block mb-1 font-medium">City</label>
            <input
              name="city"
              type="text"
              placeholder="Enter city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Pincode */}
          <div>
            <label className="block mb-1 font-medium">Pincode</label>
            <input
              name="pincode"
              type="text"
              placeholder="Enter pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Address Line 1 */}
          <div>
            <label className="block mb-1 font-medium">Address Line 1</label>
            <input
              name="address_line1"
              type="text"
              placeholder="Enter address"
              value={formData.address_line1}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Address Line 2 */}
          <div>
            <label className="block mb-1 font-medium">Address Line 2</label>
            <input
              name="address_line2"
              type="text"
              placeholder="Enter address"
              value={formData.address_line2}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Map URL */}
          <div>
            <label className="block mb-1 font-medium">Google Map URL</label>
            <input
              name="mapUrl"
              type="text"
              placeholder="Paste Google Maps URL"
              value={formData.mapUrl}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Latitude */}
          <div>
            <label className="block mb-1 font-medium">Latitude</label>
            <input
              name="latitude"
              type="text"
              placeholder="Enter latitude"
              value={formData.latitude}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Longitude */}
          <div>
            <label className="block mb-1 font-medium">Longitude</label>
            <input
              name="longitude"
              type="text"
              placeholder="Enter longitude"
              value={formData.longitude}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div className="flex gap-2  bottom-0 bg-gray-50 py-3">
            <button
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VacProfile;
