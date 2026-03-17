/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // New state for role selection
  const [file, setFile] = useState(null);
  const [profession, setProfession] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!role || !file) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", username);
      formData.append("password", password);
      formData.append("email", email);
      formData.append("profession", profession);
      formData.append("file", file);

      const response = await fetch(
        "http://localhost:8080/api/employees/create",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const userData = await response.json();
        localStorage.setItem("user", JSON.stringify(userData));
        navigate("/otp-verification");
      } else {
        alert("Failed to create account");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error creating account");
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Side: Information Section */}
      <div
        className="flex-1 bg-cover p-10 flex flex-col justify-center items-center"
        style={{ backgroundImage: "url('/sltb2.jpeg')" }}
      >
        <div className="bg-white/90 p-8 rounded-2xl shadow-md max-w-sm mx-auto text-center">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            Welcome to SLT Mobitel!
          </h1>
          <p className="text-base text-gray-700 leading-relaxed">
            Join SLT Mobitel and experience hands-on learning in real-world
            projects. Gain exposure to cutting-edge technologies and industry
            best practices.
          </p>
        </div>
      </div>

      {/* Right Side: Form Section */}
      <div className="flex-1 flex items-center justify-center p-5">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-lg max-w-sm w-full"
        >
          <h2 className="text-3xl text-blue-600 text-center mb-6">Sign Up</h2>

          {/* Username Input */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md mb-4 text-lg"
            required
          />

          {/* Email Input */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md mb-4 text-lg"
            required
          />

          {/* Password Input */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md mb-4 text-lg"
            required
          />

          {/* Role Selection - Styled Like Input Fields */}
          <div className="relative w-full mb-4">
            <select
              className="w-full p-3 border border-gray-300 rounded-md text-lg appearance-none text-gray-500"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="" disabled selected>
                Select your role
              </option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500">
              ⌄
            </div>
          </div>

          {/* Profession Input */}
          <input
            type="text"
            placeholder="Profession"
            value={profession}
            onChange={(e) => setProfession(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md mb-4 text-lg"
            required
          />

          {/* File Upload Input */}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full p-3 border border-gray-300 rounded-md mb-4 text-lg"
            required
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-md mb-4 hover:bg-blue-700"
          >
            Sign Up
          </button>

          {/* Social Buttons */}
          <div className="flex gap-2 mb-4">
            <button
              type="button"
              className="bg-blue-600 text-white p-3 flex-1 rounded-md"
            >
              f
            </button>
            <button
              type="button"
              className="bg-red-600 text-white p-3 flex-1 rounded-md"
            >
              G
            </button>
          </div>

          {/* Login Link */}
          <p className="text-center text-sm">
            Already have an account?{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              Log In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
