import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (user === "admin" && pass === "1234") {
      navigate("/landing");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200 flex items-center justify-center relative overflow-hidden">
      {/* Floating Decorations */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-pink-300 rounded-full opacity-20 animate-ping"></div>
      <div className="absolute top-40 right-20 w-12 h-12 bg-fuchsia-300 rounded-full opacity-30 animate-bounce delay-75"></div>
      <div className="absolute bottom-20 left-20 w-20 h-20 bg-pink-400 rounded-full opacity-15 animate-pulse delay-150"></div>
      <div className="absolute bottom-40 right-10 w-14 h-14 bg-fuchsia-300 rounded-full opacity-25 animate-ping delay-300"></div>

      {/* Sparkles */}
      <div className="absolute top-1/4 left-1/3 text-4xl animate-bounce-slow">✨</div>
      <div className="absolute bottom-1/4 right-1/3 text-4xl animate-bounce-slow delay-150">✨</div>

      {/* Login Card */}
      <div className="bg-gradient-to-br from-white via-pink-50 to-fuchsia-50 rounded-3xl shadow-2xl border-4 border-pink-400 p-10 w-[90%] max-w-md text-center relative z-10">
        <div className="absolute -top-4 -right-4 text-5xl">🌸</div>
        <div className="absolute -bottom-4 -left-4 text-5xl">💞</div>

        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-600 to-fuchsia-600 text-transparent bg-clip-text mb-6 drop-shadow-md">
          Welcome to SGMS 💖
        </h1>

        <p className="text-gray-700 font-medium mb-8">
          Please log in to access the <span className="font-semibold text-pink-600">Student Grade Management System</span>
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <input
              type="text"
              placeholder="Username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full p-3 border-2 border-pink-300 rounded-2xl focus:outline-none focus:border-fuchsia-400 text-gray-700 shadow-inner"
              required
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full p-3 border-2 border-pink-300 rounded-2xl focus:outline-none focus:border-fuchsia-400 text-gray-700 shadow-inner"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white py-3 rounded-2xl font-bold text-lg shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Log In
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-6">
          Hint: <b>admin / 1234</b>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
