import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../utils/constants";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signupUser = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Signup failed");
        setLoading(false);
        return;
      }

      // Save JWT Token
      localStorage.setItem("token", data.token);

      // Save user info
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Signup Successful!");

      setLoading(false);

      // Redirect to homepage
      navigate("/");
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="signup-box p-6 bg-white w-[350px] mx-auto shadow-lg rounded-lg mt-20">
      <h2 className="text-2xl font-bold mb-4 text-center">Create Account</h2>

      <input
        className="w-full p-2 border rounded mb-3"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full p-2 border rounded mb-3"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full p-2 border rounded mb-3"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={signupUser}
        className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
      >
        {loading ? "Creating account..." : "Sign Up"}
      </button>
    </div>
  );
}
