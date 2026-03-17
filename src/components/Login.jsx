import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Format data as x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append("id", id);
    formData.append("email", email);

    try {
      const response = await fetch("http://localhost:8082/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (response.ok) {
        // Store JWT token and user details
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert(`Welcome back, ${data.user.username || "User"}!`);
        navigate("/dashboard"); // Redirect to dashboard after login
      } else {
        alert(data.message || "Invalid credentials, please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Network error, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 via-teal-200 to-indigo-200 flex items-center justify-center p-6">
      <div className="bg-white bg-opacity-75 p-8 rounded-lg shadow-lg max-w-sm w-full">
        <h2 className="text-3xl text-blue-600 text-center mb-6">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* ID Input */}
          <input 
            type="text" 
            placeholder="ID" 
            value={id} 
            onChange={(e) => setId(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring focus:ring-blue-300" 
            required 
          />

          {/* Email Input */}
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring focus:ring-blue-300" 
            required 
          />

          {/* Submit Button */}
          <button 
            type="submit" 
            className={`w-full p-3 rounded-md text-white transition duration-300 ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Don't have an account? 
            <a href="/signup" className="text-blue-600 hover:underline"> Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
