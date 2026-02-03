import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Sender from "./Sender";
import Receiver from "./Receiver";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav
          style={{
            padding: "20px",
            borderBottom: "1px solid #333",
            marginBottom: "20px",
          }}
        >
          {}
          <Link to="/" style={{ marginRight: "20px", color: "white" }}>
            Generate (Sender)
          </Link>
          <Link to="/receive" style={{ color: "white" }}>
            Retrieve (Receiver)
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Sender />} />
          <Route path="/receive" element={<Receiver />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
