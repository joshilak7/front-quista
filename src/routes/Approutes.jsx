import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserRegister from "../Pages/UserRegister";
import UserLogin from "../Pages/UserLogin";
import AdminRegister from "../Pages/AdminRegister";
import AdminLogin from "../Pages/AdminLogin";
import Home from "../components/Home";
import Profile from "../components/Profile";
import Createfood from "../components/Createfood";
import Save from "../components/Save";
const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/create/food" element={<Createfood />} />
        <Route path="/saved" element={<Save />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
