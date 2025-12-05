import React from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

const BookListPage = () => {
  const books = [
    { id: 1, title: "TintuMon Jokes", available: true },
    { id: 2, title: "Children's Digest", available: false },
    { id: 3, title: "Peek-A-Boo", available: true },
    { id: 4, title: "Totto-Chan", available: true },
    { id: 5, title: "Agatha Oddly", available: true },
  ];

  return (
    <div className="bg-blue-300 min-h-screen">
      <Navbar />

      <h1 className="text-3xl font-bold text-center mt-6 mb-4 text-blue-700">
        📚 Book List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
        {books.map((book) => (
          <div className="bg-fuchsia-100 shadow-lg rounded-xl p-4" key={book.id}>
            <BookCard title={book.title} available={book.available} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookListPage;


	
