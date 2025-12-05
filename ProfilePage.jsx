import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const ProfilePage = () => {
  const nav = useNavigate();

  const goToEdit = () => {
    nav("/edit-profile");
  };

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">My Profile</h2>

        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md">
          <p className="text-lg"><strong>Name:</strong> John </p>
          <p className="text-lg mt-2"><strong>Email:</strong> john@example.com</p>

          <button
            onClick={goToEdit}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
