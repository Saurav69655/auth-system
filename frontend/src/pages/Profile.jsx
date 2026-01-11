import api from "../api/axios";

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Profile() {
  const [data, setData] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get("/profile", { withCredentials: true })
      .then(res => setData(res.data))
      .catch(err => {
      console.log("PROFILE ERROR:", err);
    });
}, []);

  return (
  <div className="bg-gray-100 min-h-screen flex justify-center p-10">
    <div className="bg-white shadow-lg p-6 rounded-md w-[600px]">
      <h2 className="text-2xl font-bold mb-4">Profile Info</h2>

      {data ? (
        <>
          <div className="mb-4">
            <p><strong>Email:</strong> {data.email}</p>
            <p><strong>Created:</strong> {new Date(data.createdAt).toLocaleString()}</p>
          </div>

          <h3 className="font-semibold mb-2">Active Sessions ({data.sessions.length}):</h3>
          <ul className="space-y-2">
            {data.sessions.map((s, i) => (
              <li key={i} className="border rounded p-2 bg-gray-50">
                <p><strong>Expires:</strong> {new Date(s.expiresAt).toLocaleString()}</p>
                <p className="text-xs text-gray-500 truncate"><strong>Token:</strong> {s.token}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        "Loading..."
      )}
    </div>
  </div>
);
}


export default Profile
