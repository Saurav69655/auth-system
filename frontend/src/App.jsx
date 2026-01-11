import { Toaster } from "react-hot-toast";
import api from "./api/axios";

import './index.css'
import { Link, Routes, Route, Navigate } from "react-router-dom"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Profile from "./pages/Profile"
import ProtectedRoute from "./ProtectedRoute";


function App() {
  return (
    <>
      {/* Navigation Bar */}
      <nav className="p-4 bg-gray-200 flex gap-4">
        <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
        <Link to="/profile" className="text-blue-600 hover:underline">Profile</Link>

        {/* Logout */}
        <button
          className="text-red-600 ml-auto hover:underline"
          onClick={async ()  => {
           await api.post("/logout");
           window.location.href = "/login";

          }}
        >
          Logout
        </button>
      </nav>
      <Toaster position="top-right" />


      {/* Routes */}
      <Routes>
        <Route path="/" element={<Navigate to="/profile" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
              path="/profile"
              element={
                         <ProtectedRoute>
                             <Profile />
                          </ProtectedRoute>
                        }
/>

        {/* Wildcard fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  )
}

export default App
