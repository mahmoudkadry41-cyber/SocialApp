import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { Outlet } from "react-router";
import LeftSidebar from "../../Components/Layouts/LeftSidebar/LeftSidebar";
import RightSidebar from "../../Components/Layouts/RightSidebar/RightSidebar";

export default function Main() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-x-5 gap-y-5 bg-slate-50 text-slate-900 ">
      <div className="col-span-1 lg:col-span-12">
        <Navbar />
      </div>
      <div className="hidden lg:block lg:col-span-3 lg:pl-4">
        <LeftSidebar />
      </div>
      <main className="col-span-1 lg:col-span-6 px-4 lg:px-0">
        <Outlet />
      </main>
      <div className="hidden lg:block lg:col-span-3 lg:pr-4">
        <RightSidebar />
      </div>
       <div className="col-span-1 lg:col-span-12">
          <Footer />
        </div>
    </div>
  );
}
