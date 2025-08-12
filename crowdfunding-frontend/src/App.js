import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import LoginSignupPage from "./components/LoginSignupPage";
import HomePage from "./components/HomePage";
import ProjectDetails from "./components/ProjectDetails";
import CreateProject from "./components/CreateProject";
import MyProjects from "./components/MyProjects";
import MyInvestments from "./components/MyInvestments";
import MyRewards from "./components/MyRewards";
import Navbar from "./components/Navbar";
import About from "./components/About";
import EditProject from "./components/EditProject";
import Footer from "./components/Footer";

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(getUser());
  const isLoggedIn = !!user;

  function handleLogout() {
    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");
    setUser(null);
    window.location.href = "/auth";
  }

  return (
    <Router>
      <div className="app">
        {isLoggedIn && <Navbar user={user} onLogout={handleLogout} />}
        <main className="main-content">
          <Routes>
            <Route path="/" element={isLoggedIn ? <HomePage user={user} /> : <Navigate to="/auth" />} />
            <Route path="/auth" element={<LoginSignupPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects/:id" element={isLoggedIn ? <ProjectDetails user={user} /> : <Navigate to="/auth" />} />
            <Route path="/projects/:id/edit" element={isLoggedIn ? <EditProject /> : <Navigate to="/auth" />} />
            <Route path="/create" element={isLoggedIn ? <CreateProject user={user} /> : <Navigate to="/auth" />} />
            <Route path="/users/:id/projects" element={isLoggedIn ? <MyProjects user={user} /> : <Navigate to="/auth" />} />
            <Route path="/users/:id/investments" element={isLoggedIn ? <MyInvestments user={user} /> : <Navigate to="/auth" />} />
            <Route path="/users/:id/rewards" element={isLoggedIn ? <MyRewards user={user} /> : <Navigate to="/auth" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
