import "./App.css";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Settings from "./pages/Settings";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <div className="app-container">
        {token && <Sidebar />}

        <div className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employees"
              element={
                <ProtectedRoute>
                  <Employees />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />{" "}
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
