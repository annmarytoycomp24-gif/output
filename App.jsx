import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/Signup";
import HomePage from "./pages/HomePage";
import BookListPage from "./pages/BookListPage";
import ProfilePage from "./pages/ProfilePage";
import RentalPage from "./pages/RentalPage";
import LogoutPage from "./pages/LogoutPage";
import AdminPage from "./pages/AdminPage";

// ADD THIS
import EditProfilePage from "./pages/EditProfilePage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/books" element={<BookListPage />} />
      <Route path="/profile" element={<ProfilePage />} />


        {/* NEW ROUTE */}
        <Route path="/edit-profile" element={<EditProfilePage />} />

        <Route path="/rental" element={<RentalPage />} />
        <Route path="/logout" element={<LogoutPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
