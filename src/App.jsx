// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import RoleManager from "./pages/RoleManager";
import UserManagement from "./pages/UserManagement";
import ClientConfig from "./pages/ClientConfig";
import TenantConfig from "./pages/TenantConfig";
import SystemConfig from "./pages/SystemConfig";
import Dashboard from "./pages/Dashboard";
import LookupManagement from "./pages/LookUpManagement";
import IdentityProviderConfig from "./pages/IdentityProviderConfig";
import Document from "./pages/DocumentCrude/Document";
import Category from "./pages/DocumentCrude/Category";
import { UserProvider } from "./context/UserContext";
import CategoryConfig from "./pages/CategoryConfig";
import ManageDocument from "./pages/ManageDocument";
import VacConfig from "./pages/VacConfig";
import VacProfile from "./pages/vac/VacProfile";
import VacCountry from "./pages/vac/VacCountry";
import VisaTypeConfig from "./pages/Visa_TypeConfig";
import AddType from "./pages/AddType";
import AddVisa from"./pages/Visa/AddVisa";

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
            <Route path="/ManageDocument" element={<ManageDocument />} />
           <Route path="/LookUpManagement" element={<LookupManagement/>}/>
            <Route path="/documents" element={<SystemConfig  />} />
            <Route path="document/AddDocument" element={<Document/>}/>
            <Route path="/categories" element={<CategoryConfig/>}/>
            <Route path="/categories/add" element={<Category/>}/>
            <Route path="/VacConfig" element={<VacConfig/>}/>
           <Route path="/vac/profile/edit/" element={<VacProfile />} />
           <Route path="vac/country/:code"element={<VacCountry/>}/>
             <Route path="/visaCountry" element={<VisaTypeConfig/>} />
              <Route path="/add-type" element={<AddType/>} />
              <Route path="/add-visa-type" element={<AddVisa/>} />

         
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
