import React from "react";

const BookCard = ({ title, available }) => {
  return (
    <div
      className={`p-4 rounded-lg shadow-md border-2 ${
        available ? "border-green-400" : "border-red-400"
      }`}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2">
        Status:{" "}
        <span className={available ? "text-green-600" : "text-red-600"}>
          {available ? "Available" : "Not Available"}
        </span>
      </p>
    </div>
  );
};

export default BookCard;

