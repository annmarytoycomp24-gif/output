import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const EditProfilePage = () => {
  const nav = useNavigate();

  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");

  const handleSave = (e) => {
    e.preventDefault();
    alert("Profile Updated Successfully!");
    nav("/profile");
  };

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Edit Profile</h2>

        <form
          onSubmit={handleSave}
          className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md"
        >
          <label className="block text-lg font-semibold">Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full mt-1"
          />

          <label className="block text-lg font-semibold mt-4">Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded w-full mt-1"
          />

          <button
            type="submit"
            className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;
