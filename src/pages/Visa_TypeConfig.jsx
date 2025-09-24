// src/pages/VisaTypeConfig.jsx
import React, { useState } from "react";
import { Card, CardContent } from "../components/ui/components";
import { Edit2, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const countries = [
  { code: "IN", name: "India", flag: "🇮🇳" },
  { code: "US", name: "United States", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
  { code: "CA", name: "Canada", flag: "🇨🇦" },
  { code: "AU", name: "Australia", flag: "🇦🇺" },
];

// Mock visa type data per country
const initialVisaData = {
  IN: [
    {
      VisaType: "Tv",
      Code: "B1",
      name: "Tourist Visa",
      description:
        "The F1 visa is for individuals who want to study at an accredited U.S. college or university",
      status: "Active",
    },
    {
      VisaType: "Bv",
      Code: "B2",
      name: "Business Visa",
      description: "Short-term business",
      status: "Inactive",
    },
  ],
  US: [
    {
      VisaType: "B",
      Code: "B1/B2",
      name: "B1/B2 Visa",
      description: "Tourist or Business",
      status: "Active",
    },
  ],
  GB: [],
  CA: [],
  AU: [],
};

const VisaTypeConfig = () => {
  const navigate = useNavigate();
  const [visaData, setVisaData] = useState(initialVisaData);
  const [countrySearch, setCountrySearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countries[0].code);
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter countries by search
  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const selectedCountryObj = countries.find(
    (c) => c.code === selectedCountry
  );

  const handleSearchChange = (e) => {
    setCountrySearch(e.target.value);
    setShowDropdown(true);
  };

  const selectCountry = (c) => {
    setSelectedCountry(c.code.toUpperCase()); // ensure uppercase
    setCountrySearch(c.name);
    setShowDropdown(false);
  };

  const handleEdit = (index) => {
    const visa = visaData[selectedCountry][index];
    const VisaType = prompt("Edit Visa Type:", visa.VisaType);
    const Code = prompt("Edit Visa Code:", visa.Code);
    const name = prompt("Edit Visa Name:", visa.name);
    const description = prompt("Edit Description:", visa.description);
    const status = prompt("Edit Status (Active/Inactive):", visa.status);
    if (VisaType && Code && name && description && status) {
      const updated = [...visaData[selectedCountry]];
      updated[index] = { ...visa, VisaType, Code, name, description, status };
      setVisaData({ ...visaData, [selectedCountry]: updated });
    }
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this visa type?")) {
      const updated = [...visaData[selectedCountry]];
      updated.splice(index, 1);
      setVisaData({ ...visaData, [selectedCountry]: updated });
    }
  };

  return (
    <div className="p-6 ml-28">
      <h1 className="text-2xl font-bold mb-4">Visa Type Configuration</h1>

      {/* Country Search */}
      <div className="mb-4 flex items-center gap-4 w-full max-w-xl relative">
        <label className="whitespace-nowrap font-medium">Select Country</label>
        <input
          type="text"
          placeholder="Search country..."
          value={countrySearch}
          onChange={handleSearchChange}
          onFocus={() => setShowDropdown(true)}
          className="flex-1 p-2 border rounded"
        />

        {showDropdown && filteredCountries.length > 0 && (
          <div className="absolute left-36 top-10 z-10 w-[calc(100%-9rem)] bg-white border rounded mt-1 max-h-40 overflow-y-auto shadow">
            {filteredCountries.map((c) => (
              <div
                key={c.code}
                className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-100"
                onClick={() => selectCountry(c)}
              >
                <span className="text-xl">{c.flag}</span>
                <span>{c.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Visa Table */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">
              Visa Types for {selectedCountryObj?.name}{" "}
              <span className="text-2xl ml-2">{selectedCountryObj?.flag}</span>
            </h2>
            <button
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={() => navigate("/add-visa-type")}
            >
              <Plus size={16} /> Add New
            </button>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visa Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {visaData[selectedCountry]?.length ? (
                  visaData[selectedCountry].map((visa, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3">{visa.VisaType || "-"}</td>
                      <td className="px-4 py-3">{visa.Code || "-"}</td>
                      <td className="px-4 py-3">{visa.name}</td>
                      <td className="px-4 py-3">{visa.description}</td>
                      <td className="px-4 py-3">
                        <span
                          className={
                            visa.status.toLowerCase() === "active"
                              ? "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
                              : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-700"
                          }
                        >
                          {visa.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 space-x-3">
                        <Edit2
                          className="inline cursor-pointer text-blue-600 hover:text-blue-800"
                          size={18}
                          onClick={() => handleEdit(idx)}
                        />
                        <Trash2
                          className="inline cursor-pointer text-red-600 hover:text-red-800"
                          size={18}
                          onClick={() => handleDelete(idx)}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-4 text-gray-500">
                      No visa types available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VisaTypeConfig;
