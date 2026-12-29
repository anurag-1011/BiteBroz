import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../utils/constants";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loginUser = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Login failed");
        setLoading(false);
        return;
      }

      // Save JWT Token
      localStorage.setItem("token", data.token);

      // Save user for showing in navbar/profile
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login Successful!");

      setLoading(false);

      // Redirect to homepage
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong.");
      setLoading(false);
    }
  };

  return (
    <div className="login-box p-6 bg-white w-[350px] mx-auto shadow-lg rounded-lg mt-20">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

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
        onClick={loginUser}
        className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-700 transition"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
      <p className="text-center mt-3">
  Don't have an account?{" "}
  <a href="/signup" className="text-blue-600 font-semibold hover:underline">
    Sign Up
  </a>
</p>

    </div>
  );
}
