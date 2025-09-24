import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2, Globe } from "lucide-react";
import StateFilter from "../pages/vac/StateFilter";

const VacConfig = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedState, setSelectedState] = useState("All");

  // Full VAC JSON array
  const vacs = [
    { code: "VAC001", name: "Mumbai", type: "VAC", address: "123, Marine Drive, Mumbai", status: "Active", country: "India", state: "Maharashtra" },
    { code: "EMBC002", name: "Delhi", type: "EMBC", address: "45, Connaught Place, Delhi", status: "Inactive", country: "India", state: "Delhi" },
    { code: "VAC003", name: "Bangalore", type: "VAC", address: "56, MG Road, Bangalore", status: "Active", country: "India", state: "Karnataka" },
    { code: "VAC004", name: "New York", type: "VAC", address: "123, Times Square, NY", status: "Active", country: "USA", state: "New York" },
    { code: "VAC005", name: "Philippines", type: "VAC", address: "13544, Square, NY", status: "Active", country: "Philippines" },
  ];

  // Unique countries
  const countries = ["All", ...new Set(vacs.map((vac) => vac.country))];

  // Filter states based on selected country
  const states =
    selectedCountry === "All"
      ? ["All", ...new Set(vacs.map((vac) => vac.state).filter(Boolean))]
      : ["All", ...new Set(vacs.filter((vac) => vac.country === selectedCountry).map((vac) => vac.state).filter(Boolean))];

  // Filter VACs based on search + filters
  const filteredVacs = vacs.filter(
    (vac) =>
      (search === "" ||
        vac.name.toLowerCase().includes(search.toLowerCase()) ||
        vac.code.toLowerCase().includes(search.toLowerCase()) ||
          vac.address.toLowerCase().includes(search.toLowerCase())) &&
      (selectedCountry === "All" || vac.country === selectedCountry) &&
      (selectedState === "All" || vac.state === selectedState)
  );

  // Handle Delete
  const handleDelete = (code) => {
    console.log("Delete VAC with code:", code);
  };

  return (
    <div className="flex min-h-screen p-6 ml-30">
      <div className="flex-1 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">VAC Management</h1>
          <p className="text-gray-600">Search and manage your Visa Application Centers</p>
          <hr className="my-2"/>
        </div>

        {/* Filters + Search Row */}
        <div className="flex flex-wrap gap-4 mb-4 items-end">
          {/* Country Filter */}
          <div>
            <label className="block mb-1 text-sm font-medium">Country</label>
            <select
              className="border rounded-md px-3 py-2"
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedState("All"); // reset state when country changes
              }}
            >
              {countries.map((c, idx) => (
                <option key={idx} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* State Filter: only show if states exist */}
          {states.length > 1 && (
            <StateFilter
              states={states}
              selectedState={selectedState}
              setSelectedState={setSelectedState}
            />
          )}

          {/* Search Box */}
          <div className="flex-1 min-w-[200px]">
            <label className="block mb-1 text-sm font-medium">Search</label>
            <input
              type="text"
              placeholder="Search by code name or address....."
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* VAC Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3">Code</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Address</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                  <th className="p-3">Country Mapping</th>
                </tr>
              </thead>
              <tbody>
                {filteredVacs.length > 0 ? (
                  filteredVacs.map((vac, index) => (
                    <tr key={index} className="hover:bg-gray-50 cursor-pointer">
                      <td className="p-3">{vac.code}</td>
                      <td className="p-3">{vac.name}</td>
                      <td className="p-3">{vac.type}</td>
                      <td className="p-3">{vac.address}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            vac.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {vac.status}
                        </span>
                      </td>
                      <td className="p-3 flex gap-3">
                        <button
                          className="text-blue-600 hover:text-blue-800"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/vac/profile/edit/`,{state:{vac}});
                          }}
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          className="text-red-600 hover:text-red-800"
                          onClick={(e) => {
                            alert("click ok to  delete record");
                            e.stopPropagation();
                            handleDelete(vac.code);
                          }}
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                      <td className="p-3">
                        <button
                          className="text-blue-600 hover:text-blue-800"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/vac/Country/${vac.code}`);
                          }}
                        >
                          <Globe size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center p-4 text-gray-500">
                      No VACs found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VacConfig;
