import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // ✅ LOAD DATA PROPERLY (FIXED)
  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem("books");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // ✅ SAVE BOOKS
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // ✅ SAVE THEME
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // ➕ ADD BOOK
  const addBook = () => {
    if (!title.trim() || !author.trim()) {
      alert("Enter all fields");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      issued: false,
    };

    setBooks((prev) => [...prev, newBook]);
    setTitle("");
    setAuthor("");
  };

  // ❌ DELETE BOOK
  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  // 🔄 ISSUE / RETURN
  const toggleIssue = (id) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, issued: !b.issued } : b
      )
    );
  };

  // 🔍 SEARCH
  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={dark ? "container dark" : "container"}>
      <h1>📚 Library Management</h1>

      <button className="toggle" onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h3>Total Books: {books.length}</h3>

      <div className="form">
        <input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button onClick={addBook}>Add Book</button>
      </div>

      <input
        className="search"
        placeholder="🔍 Search book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredBooks.length === 0 ? (
          <p>No books found</p>
        ) : (
          filteredBooks.map((b) => (
            <li key={b.id}>
              <span>
                {b.title} - {b.author}
                {b.issued && <b className="issued"> (Issued)</b>}
              </span>

              <div>
                <button onClick={() => toggleIssue(b.id)}>
                  {b.issued ? "Return" : "Issue"}
                </button>

                <button onClick={() => deleteBook(b.id)}>
                  ❌
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      <button className="clear" onClick={() => setBooks([])}>
        Clear All
      </button>
    </div>
  );
}

export default App;