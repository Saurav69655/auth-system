import toast from "react-hot-toast";
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const register = async () => {
  if (!email || !password) {
    toast.error("Email and password are required");
    return;
  }

  if (password.length < 6) {
    toast.error("Password must be at least 6 characters");
    return;
  }

  try {
    await axios.post("http://localhost:3000/auth/register", {
      email,
      password
    });

    toast.success("Registration successful!");
    navigate("/login");
  } catch (err) {
    toast.error("Email already exists");
  }
};


  return (
  <div className="bg-gray-100 min-h-screen flex justify-center items-center">
    <div className="bg-white shadow-md p-6 rounded-md w-80">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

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
        className="bg-green-600 hover:bg-green-700 text-white w-full p-2 rounded transition"
        onClick={register}
      >
        Register
      </button>
    </div>
  </div>
)

}

export default Register
