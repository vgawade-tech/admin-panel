import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import SideMenu from "./DocumentCrude/SideMenu";

const CategoryConfig = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const documents = [
    { code: "ADD0001", name: "Address Documents", status: "Active" },
    { code: "ACA0002", name: "Academic Documents", status: "Active" },
    { code: "EMP0003", name: "Employment Documents", status: "Active" },
    { code: "FIN0004", name: "Financial Documents", status: "Active" },
    { code: "IDE0005", name: "Identity Documents", status: "Active" },
    { code: "LEG0006", name: "Legal & Immigration Documents", status: "Active" },
    { code: "MIS0007", name: "Miscellaneous Documents", status: "Active" },
    { code: "PAS0008", name: "Passport Documents", status: "Active" },
    { code: "TRA0009", name: "Travel Documents", status: "Active" },
    { code: "VIS0010", name: "Visa Supporting Documents", status: "Active" }
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.code.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || doc.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex ml-10">
      {/* Sidebar */}
      <SideMenu />

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="font-bold mb-10 text-3xl">Category Management</div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
         
          {/* Search + Filter */}
          <div className="flex gap-3 w-full md:w-2/3">
            {/* Search */}
            <input
              type="text"
              placeholder="Search by code or name..."
              className="flex-1 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Filter Dropdown */}
            <select
              className="border rounded-md px-3 py-2"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Create Button */}
          <Link
            to="/categories/add"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
          >
            <Plus size={18} /> Add Category
          </Link>
        </div>

        {/* Document Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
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
                {filteredDocs.map((doc, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">{doc.code}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{doc.name}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          doc.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap space-x-3">
                      <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800">
                        <Pencil size={16} />
                      </button>
                      <button className="inline-flex items-center gap-1 text-red-600 hover:text-red-800">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredDocs.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-6 text-center text-gray-500"
                    >
                      No category found.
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

export default CategoryConfig;
