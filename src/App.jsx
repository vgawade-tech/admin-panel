// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import RoleManager from "./pages/RoleManager";
import UserManagement from "./pages/UserManagement";
import ClientConfig from "./pages/ClientConfig";
import TenantConfig from "./pages/TenantConfig";
import SystemConfig from "./pages/SystemConfig";
import RequestConfig from "./pages/RequestConfig";
import DeveloperConfig from "./pages/DeveloperConfig";
import Dashboard from "./pages/Dashboard";
import CountryConfig from "./pages/conuntryConfig";
import DocumentConfigPage from "./pages/DocumentConfig";
import IdentityProviderConfig from "./pages/IdentityProviderConfig";

import { UserProvider } from "./context/UserContext";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/roles" element={<RoleManager />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/client" element={<ClientConfig />} />
            <Route path="/tenant" element={<TenantConfig />} />
            <Route path="/identity-provider" element={<IdentityProviderConfig />} />

            {/* System Config + children */}
            <Route path="/system" element={<SystemConfig />} />

            {/* <Route path="/request" element={<RequestConfig />} /> */}
            {/* <Route path="/developer" element={<DeveloperConfig />} /> */}
            <Route path="/country" element={<CountryConfig />} />
            <Route path="/document" element={<DocumentConfigPage />} />
       
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
