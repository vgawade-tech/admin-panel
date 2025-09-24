import React, { useState } from "react";
import { Card, CardContent, Input } from "../components/ui/components";
import { Edit2, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LookupManagement = () => {
  const [activeMenu, setActiveMenu] = useState("types");
  const [statusFilter, setStatusFilter] = useState("active");
  const [searchText, setSearchText] = useState("");
    const navigate = useNavigate();

  // --- Lookup Types ---
  const [lookupTypes, setLookupTypes] = useState([
    { code: "visa_type", name: "Visa Type", status: "active" },
    { code: "visa_entries", name: "Number of entries", status: "active" },
  ]);

  // --- Lookup Values ---
  const [lookupValues, setLookupValues] = useState([
    { categoryCode: "visa_type", code: "TV", name: "Tourist Visa", status: "active" },
    { categoryCode: "visa_type", code: "BV", name: "  Business Visa", status: "active" },
  ]);

  // --- CRUD for Lookup Types ---
  const handleEditType = (code) => {
    const newName = prompt("Enter new name for the type:");
    if (newName) {
      setLookupTypes(
        lookupTypes.map((t) => (t.code === code ? { ...t, name: newName } : t))
      );
    }
  };

  const handleDeleteType = (code) => {
    if (window.confirm("Are you sure you want to delete this type?")) {
      setLookupTypes(lookupTypes.filter((t) => t.code !== code));
    }
  };

  // --- CRUD for Lookup Values ---
  const handleEditValue = (index) => {
    const newName = prompt("Enter new name for the value:");
    if (newName) {
      const newValues = [...lookupValues];
      newValues[index].name = newName;
      setLookupValues(newValues);
    }
  };

  const handleDeleteValue = (index) => {
    if (window.confirm("Are you sure you want to delete this value?")) {
      const newValues = lookupValues.filter((_, i) => i !== index);
      setLookupValues(newValues);
    }
  };

  // --- Filtered Lookup Values ---
  const filteredValues = lookupValues.filter(
    (val) =>
      (statusFilter === "all" || val.status.toLowerCase() === statusFilter) &&
      (val.categoryCode.toLowerCase().includes(searchText.toLowerCase()) ||
        val.code.toLowerCase().includes(searchText.toLowerCase()) ||
        val.name.toLowerCase().includes(searchText.toLowerCase()))
  );

  // --- Status Badge ---
  const StatusBadge = ({ status }) => (
    <span
      className={
        status.toLowerCase() === "active"
          ? "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
          : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-700"
      }
    >
      {status}
    </span>
  );

  return (
    <div className="flex h-screen ml-30 ">
      {/* Sidebar Menu */}
      <div className="w-64 bg-white text-black p-4 space-y-4 ">
        <h1 className="text-xl font-bold mb-4">Lookup Management</h1>
        <button
          className={`block w-full text-left p-2 rounded ${
            activeMenu === "types" ? "bg-gray-50" : ""
          }`}
          onClick={() => setActiveMenu("types")}
        >
          Lookup Types
        </button>

        <button
          className={`block w-full text-left p-2 rounded ${
            activeMenu === "values" ? "bg-gray-50" : ""
          }`}
          onClick={() => setActiveMenu("values")}
        >
          Lookup Values
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-auto">
        {/* Lookup Types Section */}
        {activeMenu === "types" && (
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Lookup Types</h2>
                <button className="text-sm bg-blue-50 border rounded-3xl px-4 py-2 hover:bg-blue-100"
                    onClick={() => navigate("/add-type")} >
                  Add Types
                </button>
              </div>

              <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Code
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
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
                    {lookupTypes.map((type) => (
                      <tr key={type.code} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{type.code}</td>
                        <td className="px-4 py-3">{type.name}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={type.status} />
                        </td>
                        <td className="px-4 py-3 space-x-3">
                          <Edit2
                            className="inline cursor-pointer text-blue-600 hover:text-blue-800"
                            size={18}
                            onClick={() => handleEditType(type.code)}
                          />
                          <Trash2
                            className="inline cursor-pointer text-red-600 hover:text-red-800"
                            size={18}
                            onClick={() => handleDeleteType(type.code)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Lookup Values Section */}
        {activeMenu === "values" && (
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold mb-4">Lookup Values</h2>
                {/* <button className="text-sm bg-blue-50 border rounded-3xl px-4 py-2 mb-4 hover:bg-blue-100">
                  Add Values
                </button> */}
              </div>

              {/* Filter */}
              <div className="flex gap-4 mb-4">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="all">All</option>
                </select>
                <Input
                  placeholder="Search by category, code, or name..."
                  className="w-60"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>

              {/* Table */}
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Lookup Name
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Code
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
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
                    {filteredValues.map((val, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{val.categoryCode}</td>
                        <td className="px-4 py-3">{val.code}</td>
                        <td className="px-4 py-3">{val.name}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={val.status} />
                        </td>
                        <td className="px-4 py-3 space-x-3">
                          <Edit2
                            className="inline cursor-pointer text-blue-600 hover:text-blue-800"
                            size={18}
                            onClick={() => handleEditValue(idx)}
                          />
                          <Trash2
                            className="inline cursor-pointer text-red-600 hover:text-red-800"
                            size={18}
                            onClick={() => handleDeleteValue(idx)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LookupManagement;
