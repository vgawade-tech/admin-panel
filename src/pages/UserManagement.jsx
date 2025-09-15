import { useMemo, useState } from "react";
import { Pencil, Trash2, Ban, CheckCircle } from "lucide-react";
import Modal from "../components/Modal";
import { useUsers } from "../context/UserContext";

export default function UserManagement() {
  const { users, setUsers } = useUsers();

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // 👉 role is now an array, not string
  const [form, setForm] = useState({ name: "", email: "", role: [], status: "Active" });

  // 👉 fixed list of roles
  const roleOptions = ["Admin", "Manager", "Developer", "Viewer"];

  const [search, setSearch] = useState("");
  const [roleSearch, setRoleSearch] = useState(""); // 👉 search box for role

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: "", email: "", role: [], status: "Active" });
    setIsOpen(true);
  };

  const openEdit = (id) => {
    const u = users.find((x) => x.id === id);
    if (!u) return;
    setEditingId(id);

    // 👉 role stays as array
    setForm({ name: u.name, email: u.email, role: u.role, status: u.status });
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleDisable = (id) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Disabled" : "Active" }
          : u
      )
    );
  };

  const handleSave = () => {
    const { name, email, role, status } = form;
    if (!name || !email || role.length === 0) return setIsOpen(false); // 👉 check role as array

    if (editingId == null) {
      const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      setUsers((prev) => [...prev, { id: nextId, name, email, role, status }]);
    } else {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId ? { ...u, name, email, role, status } : u
        )
      );
    }
    setIsOpen(false);
  };

  const rows = useMemo(() => users, [users]);
  const filteredRows = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter(
      (u) =>
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (Array.isArray(u.role) ? u.role.join(", ") : u.role)
          .toLowerCase()
          .includes(q) // 👉 handle array role search
    );
  }, [rows, search]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4 ">
        <h2 className="text-xl font-bold mx-30">User Management</h2>
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="border rounded px-3 py-2 w-56"
          />
          <button
            onClick={openCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
          >
            + Create User
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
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
            {filteredRows.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap">{user.name}</td>
                <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                  {user.email}
                </td>

                {/* 👉 join array roles */}
                <td className="px-4 py-3 whitespace-nowrap">
                  {Array.isArray(user.role) ? user.role.join(", ") : user.role}
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={
                      user.status === "Active"
                        ? "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
                        : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-700"
                    }
                  >
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap space-x-3">
                  <button
                    onClick={() => openEdit(user.id)}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
                    aria-label="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="inline-flex items-center gap-1 text-red-600 hover:text-red-800"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDisable(user.id)}
                    className="inline-flex items-center gap-1 text-yellow-600 hover:text-yellow-800"
                    aria-label={user.status === "Active" ? "Disable" : "Enable"}
                  >
                    {user.status === "Active" ? (
                      <Ban size={16} />
                    ) : (
                      <CheckCircle size={16} />
                    )}
                    <span>
                      {user.status === "Active" ? "Disable" : "Enable"}
                    </span>
                  </button>
                </td>
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr>
                <td
                  className="px-4 py-6 text-center text-gray-500"
                  colSpan={5}
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 👉 Modal with Multi-select for Role */}
      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={editingId == null ? "Create User" : "Edit User"}
        onSave={handleSave}
        saveLabel={editingId == null ? "Create" : "Save"}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter email"
            />
          </div>

          {/* 🔥 Multi-select Role input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Roles
            </label>

            {/* Selected roles */}
            <div className="flex flex-wrap gap-2 mb-2">
              {form.role.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1 rounded bg-blue-100 px-2 py-1 text-sm text-blue-800"
                >
                  {r}
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        role: form.role.filter((x) => x !== r),
                      })
                    }
                    className="text-blue-600 hover:text-blue-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            {/* Search input */}
            <input
              value={roleSearch}
              onChange={(e) => setRoleSearch(e.target.value)}
              placeholder="Search roles..."
              className="w-full border rounded px-3 py-2"
            />

            {/* Suggestions */}
            {roleSearch && (
              <div className="border rounded mt-1 max-h-40 overflow-y-auto bg-white shadow">
                {roleOptions
                  .filter(
                    (opt) =>
                      opt.toLowerCase().includes(roleSearch.toLowerCase()) &&
                      !form.role.includes(opt)
                  )
                  .map((opt) => (
                    <div
                      key={opt}
                      onClick={() => {
                        setForm({ ...form, role: [...form.role, opt] });
                        setRoleSearch("");
                      }}
                      className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                    >
                      {opt}
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="Active">Active</option>
              <option value="Disabled">Disabled</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
