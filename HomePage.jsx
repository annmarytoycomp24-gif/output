import React from "react";
import Navbar from "../components/Navbar";

const HomePage = () => {
  return (
    <div >
      <Navbar />
      <div className="p-8 text-center">
        <h1 className="text-5xl font-bold text-blue-50 ">Welcome to Bookstore </h1>
        <p className="mt-4 text-amber-100 text-4xl font-semibold">
         <a href="/books">Rent, manage and explore books easily.</a>
        </p>
      </div>
    </div>
  );
};

export default HomePage;

