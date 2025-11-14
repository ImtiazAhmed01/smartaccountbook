import React from 'react';
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      {/* Outlet is where the page content will be rendered */}
      <Outlet />
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;