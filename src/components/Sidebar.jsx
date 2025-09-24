// src/components/Sidebar.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Users,
  Briefcase,
  Building2,
  Settings,
  Workflow,
  FileText,
  Code2,
  MapPinned,
  SquareUser,
  FileUser,
} from "lucide-react";

export default function Sidebar() {
  const [openSystem, setOpenSystem] = useState(false); // 👈 toggle state

  return (
    // ✨ Removed "overflow-y-auto" to hide scrollbar
    <div className="h-screen bg-gray-800 text-white flex flex-col fixed">
      <nav className="flex-1 mt-6">
        <ul className="flex flex-col gap-2 px-2">
          {/* Role Manager */}
          <li>
            <Link to="/roles" className="flex flex-col items-center px-2 py-3">
              <Shield size={22} />
              <span className="text-xs mt-1 text-center">Role Manager</span>
            </Link>
          </li>

          {/* User Mgmt */}
          <li>
            <Link to="/users" className="flex flex-col items-center px-2 py-3">
              <Users size={22} />
              <span className="text-xs mt-1 text-center">User Mgmt</span>
            </Link>
          </li>

          {/* Client Config */}
          <li>
            <Link to="/client" className="flex flex-col items-center px-2 py-3">
              <Briefcase size={22} />
              <span className="text-xs mt-1 text-center">Client Config</span>
            </Link>
          </li>

          {/* Tenant Config */}
          <li>
            <Link to="/tenant" className="flex flex-col items-center px-2 py-3">
              <Building2 size={22} />
              <span className="text-xs mt-1 text-center">Tenant Config</span>
            </Link>
          </li>

          {/* Identity Config */}
          <li>
            <Link
              to="/identity-provider"
              className="flex flex-col items-center px-2 py-3"
            >
              <SquareUser size={22} />
              <span className="text-xs mt-1 text-center">Identity Config</span>
            </Link>
          </li>

          {/* System Config */}
          <li>
            <Link to="/ManageDocument" className="flex flex-col items-center px-2 py-3">
              <Settings size={22} />
              <span className="text-xs mt-1 text-center">System</span>
            </Link>
          </li>

          {/* VAC Config */}
          <li>
            <Link
              to="/VacConfig"
              className="flex flex-col items-center px-2 py-3"
            >
              <Workflow size={22} />
              <span className="text-xs mt-1 text-center">VAC Managment </span>
            </Link>
          </li>

        
          <li>
            <Link
              to="/LookUpManagement"
              className="flex flex-col items-center px-2 py-3"
            >
              <MapPinned size={22} />
              <span className="text-xs mt-1 text-center">LookUpManagement</span>
            </Link>
          </li>

          {/* Document */}
          <li>
            <Link
              to="/visaCountry"
              className="flex flex-col items-center px-2 py-3"
            >
              <FileUser size={22} />
              <span className="text-xs mt-1 text-center">VisaConfig</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
