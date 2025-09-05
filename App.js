import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Dashboard from "./components/Dashboard";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Chatbot from "./components/Chatbot";

function App() {
  // ---------- States ----------
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Not Started");
  const [targetDate, setTargetDate] = useState("");
  const [theme, setTheme] = useState("light");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Chatbot states
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [recommendedBooks, setRecommendedBooks] = useState([]);

  // ---------- Theme Detection ----------
  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(isDark ? "dark" : "light");
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setTheme(e.matches ? "dark" : "light");
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // ---------- LocalStorage ----------
  useEffect(() => {
    const savedBooks = localStorage.getItem("books");
    if (savedBooks) setBooks(JSON.parse(savedBooks));
  }, []);

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // ---------- Render ----------
  return (
    <div className={`container py-5 ${theme === "dark" ? "dark-theme" : "light-theme"}`}>
      <h1 className="text-center mb-4">📚 My Bookshelf</h1>

      {/* Dashboard */}
      <Dashboard books={books} />

      {/* SEARCH + FILTER upar */}
      <div className="row mb-4">
        <div className="col-md-8 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Title or Author"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="notCompleted">Not Completed</option>
          </select>
        </div>
      </div>

      {/* Book Form */}
      <BookForm
        books={books}
        setBooks={setBooks}
        title={title}
        setTitle={setTitle}
        author={author}
        setAuthor={setAuthor}
        status={status}
        setStatus={setStatus}
        targetDate={targetDate}
        setTargetDate={setTargetDate}
      />

      {/* Book List */}
      <BookList
        books={books}
        setBooks={setBooks}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Chatbot */}
      <Chatbot
        books={books}
        chatInput={chatInput}
        setChatInput={setChatInput}
        chatHistory={chatHistory}
        setChatHistory={setChatHistory}
        recommendedBooks={recommendedBooks}
      />
    </div>
  );
}

export default App;
