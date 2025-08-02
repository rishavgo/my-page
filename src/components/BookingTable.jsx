import React, { useState } from "react";

const bookings = [
  {
    customerName: "Priya Sharma",
    bookingId: "BID-00001",
    checkInDate: "22/11/2024",
    checkOutDate: "22/11/2024",
    email: "priya@sharma.com",
    amount: "₹50,000",
    mobile: "+91-234829499",
  },
  {
    customerName: "Mayank Singh",
    bookingId: "BID-00002",
    checkInDate: "15/11/2024",
    checkOutDate: "16/11/2024",
    email: "mayank@singh.com",
    amount: "₹49,830",
    mobile: "+91-234829499",
  },
  {
    customerName: "Rahul Sinha",
    bookingId: "BID-00003",
    checkInDate: "01/11/2024",
    checkOutDate: "02/11/2024",
    email: "rahul@sinha.com",
    amount: "₹24,310",
    mobile: "+91-234829499",
  },
  {
    customerName: "Priyanka",
    bookingId: "BID-00004",
    checkInDate: "22/10/2024",
    checkOutDate: "23/10/2024",
    email: "priyanka@uni.com",
    amount: "₹10,000",
    mobile: "+91-234829499",
  },
  {
    customerName: "Rajat Patel",
    bookingId: "BID-00005",
    checkInDate: "19/10/2024",
    checkOutDate: "20/10/2024",
    email: "rajat@patel.com",
    amount: "₹1,380",
    mobile: "+91-234829499",
  },
  {
    customerName: "Sachin Kumar",
    bookingId: "BID-00006",
    checkInDate: "15/10/2024",
    checkOutDate: "16/10/2024",
    email: "sachin@kumar.com",
    amount: "₹36,000",
    mobile: "+91-234829499",
  },
  {
    customerName: "Stutee Tiwari",
    bookingId: "BID-00007",
    checkInDate: "12/10/2024",
    checkOutDate: "13/10/2024",
    email: "stutee@tiwari.com",
    amount: "₹12,000",
    mobile: "+91-234829499",
  },
  {
    customerName: "Stutee Tiwari",
    bookingId: "BID-00008",
    checkInDate: "27/09/2024",
    checkOutDate: "28/09/2024",
    email: "stutee@tiwari.com",
    amount: "₹9,000",
    mobile: "+91-234829499",
  },
];

const BookingTable = () => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [headerChecked, setHeaderChecked] = useState(false);

  const toggleAll = () => {
    if (headerChecked) {
      setSelectedRows([]);
    } else {
      setSelectedRows(bookings.map((_, i) => i));
    }
    setHeaderChecked(!headerChecked);
  };

  const toggleRow = (index) => {
    if (selectedRows.includes(index)) {
      setSelectedRows(selectedRows.filter((i) => i !== index));
    } else {
      setSelectedRows([...selectedRows, index]);
    }
  };

  const renderCheckbox = (checked, onClick) => (
    <div onClick={onClick} className="cursor-pointer">
      {checked ? (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="0.5" y="0.5" width="19" height="19" rx="5.5" fill="white" stroke="#D0D5DD" />
          <path d="M5 10.5L8.5 14L15 7" stroke="#475467" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="0.5" y="0.5" width="19" height="19" rx="5.5" fill="white" stroke="#D0D5DD" />
        </svg>
      )}
    </div>
  );

  const infoIcon = (
    <svg className="inline-block ml-1 mb-[2px]" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6.06 6C6.217 5.554 6.526 5.178 6.933 4.939c.407-.24.886-.327 1.352-.247.466.08.888.322 1.192.683.304.361.471.818.47 1.29 0 1.334-2 2-2 2M8 11.333h.007M14.667 8c0 3.682-2.985 6.667-6.667 6.667S1.333 11.682 1.333 8 4.318 1.333 8 1.333c3.682 0 6.667 2.985 6.667 6.667Z"
        stroke="#98A2B3"
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div className="w-full h-[800px] bg-white rounded-[12px] overflow-hidden p-6">
      <table className="w-full text-sm font-medium text-left table-fixed border border-[#EAECF0]">
        <thead className="bg-gray-100 text-gray-900 font-medium text-xs">
          <tr>
            <th className="w-[40px] px-2 py-4 text-center">
              {renderCheckbox(headerChecked, toggleAll)}
            </th>
            <th className="px-2 py-4">Customer Name</th>
            <th className="px-2 py-4">
              <div className="flex items-center">Booking ID {infoIcon}</div>
            </th>
            <th className="px-2 py-4">
              <div className="flex items-center">Check In Date {infoIcon}</div>
            </th>
            <th className="px-2 py-4">Check Out Date</th>
            <th className="px-2 py-4">Email Address</th>
            <th className="px-2 py-4">Amount</th>
            <th className="px-2 py-4">Mobile Number</th>
            <th className="px-2 py-4 text-center">
              <div className="flex items-center justify-center gap-1">
                Action
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1.333v9.333M6 10.667l4.667-4.667M6 10.667L1.333 6"
                    stroke="#475467"
                    strokeWidth="1.333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking, index) => (
            <tr
              key={index}
              className={`border-t border-gray-200 hover:bg-gray-50 ${
                index === bookings.length - 1 ? "border-b border-[#EAECF0]" : ""
              }`}
            >
              <td className="px-2 py-4 text-center">
                {renderCheckbox(selectedRows.includes(index), () =>
                  toggleRow(index)
                )}
              </td>
              <td className="px-2 py-4 text-gray-900 font-medium text-sm">
                {booking.customerName}
              </td>
              <td className="px-2 py-4 text-gray-900 font-medium text-sm">
                {booking.bookingId}
              </td>
              <td className={`px-2 py-4 font-medium text-sm ${
                booking.customerName === "Priya Sharma"
                  ? "text-[#D92D20]"
                  : "text-gray-900"
              }`}>
                {booking.checkInDate}
              </td>
              <td className={`px-2 py-4 text-sm ${
                booking.customerName === "Priya Sharma"
                  ? "text-gray-600 font-normal opacity-[0.22]"
                  : "text-gray-900 font-medium"
              }`}>
                {booking.checkOutDate}
              </td>
              <td className="px-2 py-4 text-gray-900 font-medium text-sm">
                {booking.email}
              </td>
              <td className="px-2 py-4 text-gray-900 font-medium text-sm">
                {booking.amount}
              </td>
              <td className="px-2 py-4 text-gray-900 font-medium text-sm">
                {booking.mobile}
              </td>
              <td className="px-2 py-4 text-center">
                <button className="p-[2px]">
                  <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
                    <path
                      d="M2 12.5c.828 0 1.5.672 1.5 1.5S2.828 15.5 2 15.5 0.5 14.828 0.5 14s.672-1.5 1.5-1.5ZM2 6.5c.828 0 1.5.672 1.5 1.5S2.828 9.5 2 9.5 0.5 8.828 0.5 8s.672-1.5 1.5-1.5ZM2 .5c.828 0 1.5.672 1.5 1.5S2.828 3.5 2 3.5.5 2.828.5 2 1.172.5 2 .5Z"
                      fill="#64748B"
                      stroke="#6B7280"
                    />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingTable;
