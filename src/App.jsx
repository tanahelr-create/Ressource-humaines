import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";

import AdminRHDashboard from "./pages/admin-rh/Dashboard";
import PEDashboard from "./pages/pe/Dashboard";
import PATDashboard from "./pages/pat/Dashboard";

import AdminRHEmployees from "./pages/admin-rh/Employees";

import Profile from "./pages/employee/Profile";
import Documents from "./pages/employee/Documents";
import Leaves from "./pages/employee/Leaves";

import { peMenu, patMenu } from "./config/menus";
import { peUser, patUser } from "./config/users";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Connexion */}
        <Route
          path="/login"
          element={<Login />}
        />
        {/* Espace Administrateur RH */}
        <Route
          path="/admin-rh/dashboard"
          element={<AdminRHDashboard />}
        />

        {/* Gestion des employés */}
        <Route
          path="/admin-rh/employes"
          element={<AdminRHEmployees />}
        />

        {/* Espace PAT */}
        <Route
          path="/pat/dashboard"
          element={<PATDashboard />}
        />

        <Route
          path="/pat/profil"
          element={
            <Profile
              menuItems={patMenu}
              user={patUser}
            />
          }
        />

        <Route
          path="/pat/documents"
          element={
            <Documents
              menuItems={patMenu}
              user={patUser}
            />
          }
        />

        <Route
          path="/pat/conges"
          element={
            <Leaves
              menuItems={patMenu}
              user={patUser}
            />
          }
        />


        {/* Espace PE */}
        <Route
          path="/pe/dashboard"
          element={<PEDashboard />}
        />

        <Route
          path="/pe/profil"
          element={
            <Profile
              menuItems={peMenu}
              user={peUser}
            />
          }
        />

        <Route
          path="/pe/documents"
          element={
            <Documents
              menuItems={peMenu}
              user={peUser}
            />
          }
        />

        <Route
          path="/pe/conges"
          element={
            <Leaves
              menuItems={peMenu}
              user={peUser}
            />
          }
        />

        {/* Route par défaut */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;