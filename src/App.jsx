import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Importing pages/components
import Homepage from "./page/homepage";
import InterviewPage from "./page/InterviewPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for homepage */}
        <Route path="/" element={<Homepage />} />

        {/* Route for interview page */}
        <Route path="/interview" element={<InterviewPage />} />
      </Routes>
    </Router>
  );
}

export default App;
