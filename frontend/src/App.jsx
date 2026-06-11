import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JarvisLayout from './components/JarvisLayout';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import UserProfile from './components/UserProfile';
import ChatHistory from "./components/ChatHistory";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<JarvisLayout />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/chat" element={<JarvisLayout />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/history" element={<ChatHistory />} />

      </Routes>
    </Router>
  );
}

export default App;