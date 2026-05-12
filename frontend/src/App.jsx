import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import BookAppointment from "./pages/BookAppointment";

function CalendarPage() {

  const navigate = useNavigate();

  const holidays = [

    {
      title: "New Year",
      date: "2026-01-01",
      color: "red",
    },

    {
      title: "Makar Sankranti",
      date: "2026-01-14",
      color: "orange",
    },

    {
      title: "Republic Day",
      date: "2026-01-26",
      color: "green",
    },

    {
      title: "Maha Shivratri",
      date: "2026-02-15",
      color: "purple",
    },

    {
      title: "Holi",
      date: "2026-03-04",
      color: "pink",
    },

    {
      title: "Gudhi Padwa",
      date: "2026-03-19",
      color: "orange",
    },

    {
      title: "Ram Navami",
      date: "2026-03-27",
      color: "blue",
    },

    {
      title: "Mahavir Jayanti",
      date: "2026-04-02",
      color: "brown",
    },

    {
      title: "Good Friday",
      date: "2026-04-03",
      color: "black",
    },

    {
      title: "Ambedkar Jayanti",
      date: "2026-04-14",
      color: "navy",
    },

    {
      title: "Labour Day",
      date: "2026-05-01",
      color: "gray",
    },

    {
      title: "Buddha Purnima",
      date: "2026-05-22",
      color: "gold",
    },

    {
      title: "Bakrid",
      date: "2026-05-28",
      color: "green",
    },

    {
      title: "Muharram",
      date: "2026-06-26",
      color: "darkgreen",
    },

    {
      title: "Independence Day",
      date: "2026-08-15",
      color: "orange",
    },

    {
      title: "Raksha Bandhan",
      date: "2026-08-29",
      color: "pink",
    },

    {
      title: "Janmashtami",
      date: "2026-09-03",
      color: "blue",
    },

    {
      title: "Ganesh Chaturthi",
      date: "2026-09-10",
      color: "orange",
    },

    {
      title: "Gandhi Jayanti",
      date: "2026-10-02",
      color: "green",
    },

    {
      title: "Dussehra",
      date: "2026-10-20",
      color: "red",
    },

    {
      title: "Diwali",
      date: "2026-11-08",
      color: "gold",
    },

    {
      title: "Bhai Dooj",
      date: "2026-11-10",
      color: "purple",
    },

    {
      title: "Christmas",
      date: "2026-12-25",
      color: "red",
    },

  ];

  const handleDateClick = (info) => {

    navigate("/book", {
      state: {
        date: info.dateStr,
      },
    });
  };

  return (
    <div className="p-5">

      <h1 className="text-3xl font-bold mb-5 text-center">
        Hospital Appointment Calendar
      </h1>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height="90vh"
        events={holidays}
        dateClick={handleDateClick}
      />

    </div>
  );
}

export default function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<CalendarPage />} />

        <Route
          path="/book"
          element={<BookAppointment />}
        />

      </Routes>

    </BrowserRouter>
  );
}