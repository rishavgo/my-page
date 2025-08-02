// src/App.jsx
import React from "react";
import Sidebar from "./components/Sidebar";
import RoomBooking from "./components/RoomBooking";
import RoomBookingTabs from "./components/RoomBookingTabs";
import BookingFilters from "./components/BookingFilters";
import BookingTable from "./components/BookingTable";
import "./index.css";

const App = () => {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB]" style={{ fontFamily: "Inter, sans-serif" }}>
      <Sidebar />
      <div className="flex-1 bg-white">
        <RoomBooking />
        <RoomBookingTabs />
        <div className="px-8">
          <BookingFilters />
          <BookingTable />
        </div>
      </div>
    </div>
  );
};

export default App;
