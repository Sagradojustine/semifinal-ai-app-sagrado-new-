import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      navigate("/"); // Redirect back to login page
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200 flex items-start justify-center p-4 pt-24 relative overflow-hidden">
      {/* Floating decorations */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-pink-300 rounded-full opacity-20 animate-ping"></div>
      <div className="absolute top-40 right-20 w-12 h-12 bg-fuchsia-300 rounded-full opacity-30 animate-bounce delay-75"></div>
      <div className="absolute bottom-20 left-20 w-20 h-20 bg-pink-400 rounded-full opacity-15 animate-pulse delay-150"></div>
      <div className="absolute bottom-40 right-10 w-14 h-14 bg-fuchsia-300 rounded-full opacity-25 animate-ping delay-300"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-pink-500 via-pink-600 to-fuchsia-500 backdrop-blur-sm shadow-xl z-30 border-b-4 border-pink-300">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="text-2xl font-bold text-white drop-shadow-lg">💖 SGMS</div>

          <div className="flex items-center space-x-2">
            <a
              href="#students"
              className="px-4 py-2 rounded-full text-sm font-semibold text-white hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-md"
            >
              Students
            </a>
            <a
              href="#subjects"
              className="px-4 py-2 rounded-full text-sm font-semibold text-white hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-md"
            >
              Subjects
            </a>
            <a
              href="#grades"
              className="px-4 py-2 rounded-full text-sm font-semibold text-white hover:bg-white/25 hover:scale-105 transition-all duration-300 shadow-md"
            >
              Grades
            </a>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full text-sm font-semibold text-pink-600 bg-white hover:bg-pink-100 hover:scale-105 transition-all duration-300 shadow-md border border-pink-300"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-4xl mx-auto text-center w-full relative z-10">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="text-4xl animate-bounce">✨</span>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-600 via-fuchsia-600 to-pink-600 text-transparent bg-clip-text drop-shadow-md animate-fade-in">
            Student Grade Management System
          </h1>
          <span className="text-4xl animate-bounce delay-150">✨</span>
        </div>

        <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto font-medium animate-fade-in-up drop-shadow-sm">
          A comprehensive platform for managing student information, subjects, and grades with performance analytics and reporting.
        </p>

        {/* Profile Card */}
        <div className="bg-gradient-to-br from-white via-pink-50 to-fuchsia-50 rounded-3xl shadow-2xl p-8 mb-8 max-w-md mx-auto border-4 border-pink-400 relative transform hover:scale-105 transition-transform duration-300">
          <div className="absolute -top-4 -right-4 text-5xl">⭐</div>
          <div className="absolute -bottom-4 -left-4 text-5xl">💕</div>

          <div className="flex flex-col items-center">
            <div className="relative mb-4 group">
              <img
                src="prof.jpg"
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-pink-500 shadow-xl group-hover:border-fuchsia-500 transition-all duration-300"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 rounded-full p-2 shadow-lg">
                <span className="text-white text-xl">✨</span>
              </div>
            </div>

            <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 text-transparent bg-clip-text mb-1">
              Justine Britney Irish Sagrado
            </h3>
            <p className="text-pink-600 font-bold mb-6 text-lg">BSIT Student 🎓</p>
          </div>
        </div>

        {/* Features Card */}
        <div className="bg-gradient-to-br from-white via-pink-50 to-fuchsia-50 rounded-3xl shadow-2xl p-8 max-w-2xl mx-auto border-4 border-fuchsia-400 transform hover:scale-105 transition-transform duration-300">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-pink-600 to-fuchsia-600 text-transparent bg-clip-text mb-6 flex items-center justify-center gap-3">
            <span className="text-4xl">💖</span>
            System Features
            <span className="text-4xl">💖</span>
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {[
              "Student Information Management",
              "Subject and Course Management",
              "Grade Recording and Calculation",
              "Performance Analytics",
              "Real-time Data Storage",
              "Responsive Design",
            ].map((feature, i) => (
              <li
                key={i}
                className="flex items-center bg-gradient-to-br from-pink-100 to-pink-50 p-4 rounded-2xl shadow-md border-2 border-pink-200 hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                <span className="text-pink-600 mr-3 text-2xl font-bold">✓</span>
                <span className="text-gray-800 font-semibold">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Landing;
