import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // admin or user

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-wide cursor-pointer" onClick={() => navigate("/home")}>
        📚 Bookstore App
      </h1>

      <div className="flex space-x-6 text-lg">
        <Link to="/home" className="hover:text-yellow-300">Home</Link>
        <Link to="/books" className="hover:text-yellow-300">Books</Link>
        <Link to="/rental" className="hover:text-yellow-300">Rent</Link>
        <Link to="/profile" className="hover:text-yellow-300">Profile</Link>
        <Link to="/edit-profile" className="hover:text-yellow-300">Edit Profile</Link>
        {role === "admin" && <Link to="/admin" className="hover:text-yellow-300">Admin</Link>}
        <button onClick={handleLogout} className="hover:text-red-300">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
