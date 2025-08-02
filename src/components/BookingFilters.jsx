import React, { useState, useRef } from "react";

const BookingFilters = () => {
  const [selectedOption, setSelectedOption] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");
  const dateInputRef = useRef(null);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  return (
    <div
      className="flex items-center justify-between bg-white px-6 py-3 mt-4 w-full h-[72px]"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Left Section: Select, Date, Search */}
      <div className="flex items-center space-x-4">
        {/* Select Option Dropdown */}
        <div className="relative">
          <select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="w-[174px] h-[40px] rounded-lg px-4 text-sm font-semibold text-gray-700 
                       border border-gray-300 bg-white shadow-sm focus:outline-none appearance-none leading-5"
          >
            <option value="All" className="font-normal text-[#667085]">
              Select Option
            </option>
            <option value="Advance" className="font-normal text-[#344054]">
              Advance
            </option>
            <option value="Booked" className="font-normal text-[#344054]">
              Booked
            </option>
            <option value="Cancelled" className="font-normal text-[#344054]">
              Cancelled
            </option>
          </select>

          {/* Custom dropdown arrow */}
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Select Date */}
        <div className="relative flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-gray-700
                        border border-gray-300 bg-white shadow-sm w-[174px] h-[40px] leading-5">
          <svg
            className="cursor-pointer"
            width="17"
            height="19"
            viewBox="0 0 17 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={() => dateInputRef.current?.showPicker()}
          >
            <path
              d="M16 7.66667H1M11.8333 1V4.33333M5.16667 1V4.33333M5 17.6667H12C13.4001 17.6667 14.1002 17.6667 14.635 17.3942C15.1054 17.1545 15.4878 16.772 15.7275 16.3016C16 15.7669 16 15.0668 16 13.6667V6.66667C16 5.26654 16 4.56647 15.7275 4.03169C15.4878 3.56129 15.1054 3.17883 14.635 2.93915C14.1002 2.66667 13.4001 2.66667 12 2.66667H5C3.59987 2.66667 2.8998 2.66667 2.36502 2.93915C1.89462 3.17883 1.51217 3.56129 1.27248 4.03169C1 4.56647 1 5.26654 1 6.66667V13.6667C1 15.0668 1 15.7669 1.27248 16.3016C1.51217 16.772 1.89462 17.1545 2.36502 17.3942C2.8998 17.6667 3.59987 17.6667 5 17.6667Z"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <input
            ref={dateInputRef}
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />

          <span
            className={`ml-2 text-sm leading-5 ${
              selectedDate ? "text-[#344054] font-semibold" : "text-[#667085] font-normal"
            }`}
          >
            {selectedDate ? formatDate(selectedDate) : "Select Date"}
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex items-center rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 w-[260px] h-[40px]
                        focus-within:ring-2 focus-within:ring-[#00C49A] transition 
                        border border-gray-300 bg-white shadow-sm">
          <svg
            className="mr-2"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.5 16.5L13.5834 13.5833M15.6667 8.58333C15.6667 12.4954 12.4954 15.6667 8.58333 15.6667C4.67132 15.6667 1.5 12.4954 1.5 8.58333C1.5 4.67132 4.67132 1.5 8.58333 1.5C12.4954 1.5 15.6667 4.67132 15.6667 8.58333Z"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search for invoices..."
            className="w-full focus:outline-none text-sm font-normal text-[#667085] leading-5"
          />
        </div>
      </div>

      {/* Right Section: Customize Columns & Download */}
      <div className="flex items-center space-x-3">
        <button className="flex items-center px-3 py-2 text-sm font-semibold text-gray-700 leading-5 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50 h-[40px]">
          <svg
            className="mr-2"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.66667 1.5H4.16667C3.23325 1.5 2.76654 1.5 2.41002 1.68166C2.09641 1.84144 1.84144 2.09641 1.68166 2.41002C1.5 2.76654 1.5 3.23325 1.5 4.16667V13.8333C1.5 14.7668 1.5 15.2335 1.68166 15.59C1.84144 15.9036 2.09641 16.1586 2.41002 16.3183C2.76654 16.5 3.23325 16.5 4.16667 16.5H4.66667C5.60009 16.5 6.0668 16.5 6.42332 16.3183C6.73692 16.1586 6.99189 15.9036 7.15168 15.59C7.33333 15.2335 7.33333 14.7668 7.33333 13.8333V4.16667C7.33333 3.23325 7.33333 2.76654 7.15168 2.41002C6.99189 2.09641 6.73692 1.84144 6.42332 1.68166C6.0668 1.5 5.60009 1.5 4.66667 1.5Z"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13.8333 1.5H13.3333C12.3999 1.5 11.9332 1.5 11.5767 1.68166C11.2631 1.84144 11.0081 2.09641 10.8483 2.41002C10.6667 2.76654 10.6667 3.23325 10.6667 4.16667V13.8333C10.6667 14.7668 10.6667 15.2335 10.8483 15.59C11.0081 15.9036 11.2631 16.1586 11.5767 16.3183C11.9332 16.5 12.3999 16.5 13.3333 16.5H13.8333C14.7668 16.5 15.2335 16.5 15.59 16.3183C15.9036 16.1586 16.1586 15.9036 16.3183 15.59C16.5 15.2335 16.5 14.7668 16.5 13.8333V4.16667C16.5 3.23325 16.5 2.76654 16.3183 2.41002C16.1586 2.09641 15.9036 1.84144 15.59 1.68166C15.2335 1.5 14.7668 1.5 13.8333 1.5Z"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Customize Columns
        </button>

        <button className="flex items-center px-3 py-2 text-sm font-semibold text-gray-700 leading-5 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50 h-[40px]">
          <svg
            className="mr-2"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.5 12.5V13.5C17.5 14.9001 17.5 15.6002 17.2275 16.135C16.9878 16.6054 16.6054 16.9878 16.135 17.2275C15.6002 17.5 14.9001 17.5 13.5 17.5H6.5C5.09987 17.5 4.3998 17.5 3.86502 17.2275C3.39462 16.9878 3.01217 16.6054 2.77248 16.135C2.5 15.6002 2.5 14.9001 2.5 13.5V12.5M14.1667 8.33333L10 12.5M10 12.5L5.83333 8.33333M10 12.5V2.5"
              stroke="#344054"
              strokeWidth="1.66667"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Download
        </button>
      </div>
    </div>
  );
};

export default BookingFilters;
