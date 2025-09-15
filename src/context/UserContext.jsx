import { createContext, useContext, useState } from "react";

const UserContext = createContext();

const initialMockUsers = [
  { id: 1, name: "Vishal", email: "vishal@test.com", role: "employe", status: "Active" },
  { id: 2, name: "poonam", email: "poonam@test.com", role: "Manager", status: "Disabled" },
  { id: 3, name: "Admin", email: "admin@test.com", role: "Viewer", status: "Active" },
];

export function UserProvider({ children }) {
  const [users, setUsers] = useState(initialMockUsers);
  return (
    <UserContext.Provider value={{ users, setUsers }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUsers = () => useContext(UserContext);



