import React, { useState } from "react";
import { Note, Category } from "../types/note";

interface CalendarViewProps {
  notes: Note[];
  categories: Category[];
  onAddNote: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({
  notes,
  categories,
  onAddNote,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getNotesForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return notes.filter((note) => note.date === dateStr);
  };

  const handleDateClick = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    onAddNote(dateStr);
  };

  const renderCalendarDays = () => {
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayNotes = getNotesForDate(day);
      const isToday =
        today.getDate() === day &&
        today.getMonth() === month &&
        today.getFullYear() === year;

      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday ? "today" : ""} ${dayNotes.length > 0 ? "has-notes" : ""}`}
          onClick={() => handleDateClick(day)}
        >
          <span className="day-number">{day}</span>
          {dayNotes.length > 0 && (
            <div className="note-indicator">
              <span className="note-count">{dayNotes.length}</span>
            </div>
          )}
        </div>,
      );
    }

    return days;
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={goToPreviousMonth} className="calendar-nav-btn">
          ←
        </button>
        <h2 className="calendar-title">
          {monthNames[month]} {year}
        </h2>
        <button onClick={goToNextMonth} className="calendar-nav-btn">
          →
        </button>
      </div>

      <div className="calendar-grid">
        {dayNames.map((dayName) => (
          <div key={dayName} className="calendar-day-header">
            {dayName}
          </div>
        ))}
        {renderCalendarDays()}
      </div>

      <div className="calendar-legend">
        <p>Click on any date to add a note for that day</p>
      </div>
    </div>
  );
};

export default CalendarView;
