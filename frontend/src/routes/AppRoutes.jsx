import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import UserLogin from "../components/auth/UserLogin";
import UserRegister from "../components/auth/UserRegister";
import FoodPartnerLogin from "../components/auth/FoodPartnerLogin";
import FoodPartnerRegister from "../components/auth/FoodPartnerRegister";
import Home from "../components/general/Home";
const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/" element={<Home />} />
        <Route path="/crete-food" element={ <div>Create Fod</div> }></Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
 