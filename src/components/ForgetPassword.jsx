import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);

    // Add logic for login validation here
  };

  return (
    <div
      className="flex items-center justify-center h-screen bg-cover"
      style={{ backgroundImage: "url('/slt1.png')" }}
    >
      <div className="bg-white p-8 rounded-lg max-w-sm w-full shadow-lg text-center opacity-95">
        <img src="/slt_logo.png" alt="SLT Mobitel Logo" className="h-15 mb-4" />
        <h1 className="text-2xl font-bold text-blue-600 mb-6">
          Reset Password
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md text-lg"
            required
          />

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-md text-lg hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
