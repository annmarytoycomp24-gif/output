import React from "react";
import Navbar from "../components/Navbar";

const RentalPage = () => {
  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h2 className="text-2xl font-bold text-blue-50">Book Rental</h2>
        <p className="mt-4 text-lg text-amber-800">Select a book to rent.</p>
      </div>
    </div>
  );
};

export default RentalPage;