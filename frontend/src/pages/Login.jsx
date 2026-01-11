import toast from "react-hot-toast";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      toast.error("Email and password are required");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/auth/login",
        { email, password },
        { withCredentials: true }
      );

      toast.success("Login successful!");

      setTimeout(() => {
        navigate("/profile");
      }, 100);

    } catch (err) {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">
      <div className="bg-white shadow-md p-6 rounded-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-4 rounded"
          placeholder="Password"
          type="password"
          onChange={e => setPassword(e.target.value)}
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white w-full p-2 rounded transition"
          onClick={login}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
