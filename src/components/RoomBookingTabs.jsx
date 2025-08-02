import React, { useState } from "react";

const RoomBookingTabs = () => {
  const tabs = ["All", "Advance", "Booked", "Cancel"];
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div
      className="bg-white w-full font-inter"
      style={{ fontFamily: "Inter, sans-serif" }} // ✅ Inter applied
    >
      {/* Tabs Section with spacing from RoomBooking border */}
      <div className="px-8 mt-4">
        <div className="flex justify-start space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab
                  ? "text-[#101111] border-b-2 border-[#101111]"
                  : "text-[#667085]"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoomBookingTabs;
