"use client";

import { useState } from "react";

export default function Calendar({ onDateSelect }: { onDateSelect: (date: string) => void }) {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0]);

  // Get current month days
  const getDaysInMonth = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (string | null)[] = [];
    
    // Add empty slots for days before the first of month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push(date.toISOString().split("T")[0]);
    }
    
    return days;
  };

  const days = getDaysInMonth();
  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];
  const monthName = new Date().toLocaleString("default", { month: "long", year: "numeric" });

  const handleClick = (date: string) => {
    setSelectedDate(date);
    onDateSelect(date);
  };

  return (
    <div>
      <div className="text-center mb-4">
        <span className="text-zinc-400 text-sm">{monthName}</span>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, i) => (
          <div key={i} className="text-center text-xs text-zinc-500 font-medium">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, i) => {
          if (!date) {
            return <div key={i} className="h-8"></div>;
          }
          
          const dayNum = new Date(date).getDate();
          const isSelected = date === selectedDate;
          const isToday = date === new Date().toISOString().split("T")[0];
          
          return (
            <button
              key={date}
              onClick={() => handleClick(date)}
              className={`h-8 rounded-lg flex items-center justify-center text-sm transition-all ${
                isSelected 
                  ? "bg-blue-600 text-white font-bold" 
                  : isToday
                    ? "bg-zinc-800 text-white border border-zinc-700"
                    : "hover:bg-zinc-800 text-zinc-400"
              }`}
            >
              {dayNum}
            </button>
          );
        })}
      </div>
    </div>
  );
}