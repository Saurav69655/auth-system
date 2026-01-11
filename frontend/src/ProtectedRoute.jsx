import api from "./api/axios";
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ProtectedRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    api.get("/profile")
      .then(() => {
        setAllowed(true);
        setChecking(false);
      })
      .catch(async () => {
        // attempt refresh token
        try {
          await api.post("/refresh");
          setAllowed(true);
        } catch {
          setAllowed(false);
        }
        setChecking(false);
      });
  }, []);

  if (checking) return <div>Loading...</div>;
  if (!allowed) return <Navigate to="/login" replace />;

  return children;
}

export default ProtectedRoute;
