import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import PostDetail from "./pages/PostDetail";

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>Post Browser</h1>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/post/:id" element={<PostDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
