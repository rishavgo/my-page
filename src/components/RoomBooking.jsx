import React from "react";

const RoomBooking = () => {
  return (
    <div
      className="bg-white flex items-center justify-between px-8 h-[88px] border-b border-[#EAECF0] font-inter"
      style={{ fontFamily: "Inter, sans-serif" }} // ✅ Inter applied
    >
      {/* Left side: Heading */}
      <h1 className="font-bold text-[30px] leading-[38px] text-[#101111]">
        Room booking system
      </h1>

      {/* Right side: New Booking Button */}
      <button className="flex items-center bg-[#00C49A] text-white h-[40px] pl-4 pr-0 rounded-md overflow-hidden">
        <span className="text-sm font-medium">New Booking</span>
        <span className="ml-2 flex items-center justify-center bg-[#F5B700] h-[40px] w-[38px] rounded-tr-[8px] rounded-br-[8px] border-l border-[#121313] p-[9px]">
          {/* Use any icon here; ➤ is temporary */}
          ➤
        </span>
      </button>
    </div>
  );
};

export default RoomBooking;
