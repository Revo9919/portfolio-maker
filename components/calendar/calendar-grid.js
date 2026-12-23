"use client";
import { localDay } from "@/lib/utils";

import React, { useState, useEffect } from "react";
import CalendarEvent from "./event";

export default function CalendarGrid({
    currentDate,
    events,
    onDateClick,
    onEventClick
}) {
    const [calendarDays, setCalendarDays] = useState([]);

    useEffect(() => {
        // Generate calendar days for current month view
        generateCalendarDays();
    }, [currentDate, events]);

    const generateCalendarDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Get first day of the month and total days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Get last few days of previous month to fill first week
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        const prevMonthDays = Array.from({ length: firstDay }, (_, i) => ({
            date: new Date(year, month - 1, daysInPrevMonth - firstDay + i + 1),
            isCurrentMonth: false
        }));

        // Current month days
        const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => ({
            date: new Date(year, month, i + 1),
            isCurrentMonth: true
        }));

        // Calculate how many days we need from next month
        const totalDaysShown = Math.ceil((firstDay + daysInMonth) / 7) * 7;
        const nextMonthDays = Array.from(
            { length: totalDaysShown - (prevMonthDays.length + currentMonthDays.length) },
            (_, i) => ({
                date: new Date(year, month + 1, i + 1),
                isCurrentMonth: false
            })
        );

        // Combine all days
        setCalendarDays([...prevMonthDays, ...currentMonthDays, ...nextMonthDays]);
    };

    // Group events by date for efficient lookup
    const getEventsForDate = (date) => {
        // Convert date to string format YYYY-MM-DD for comparison
        const dateString = localDay(date);

        return events.filter(event => {
            const eventStart = new Date(event.startDate);
            const eventEnd = new Date(event.endDate);
            const eventStartDate = localDay(eventStart);
            const eventEndDate = localDay(eventEnd);

            // Check if date is within event range (inclusive)
            const currentDateObj = new Date(date);
            currentDateObj.setHours(0, 0, 0, 0);

            const eventStartObj = new Date(eventStart);
            eventStartObj.setHours(0, 0, 0, 0);

            const eventEndObj = new Date(eventEnd);
            eventEndObj.setHours(0, 0, 0, 0);

            return currentDateObj >= eventStartObj && currentDateObj <= eventEndObj;
        });
    };

    // Check if a date is today
    const isToday = (date) => {
        const today = new Date();
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    };

    return (
        <>
            <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div
                        key={day}
                        className="text-center py-2 font-semibold text-gray-600 dark:text-gray-300"
                    >
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                    const dateEvents = getEventsForDate(day.date);
                    const isCurrentDay = isToday(day.date);
                    const maxVisibleEvents = 3; // Max number of events to show before "more" indicator
                    const hasMoreEvents = dateEvents.length > maxVisibleEvents;
                    const displayEvents = dateEvents.slice(0, maxVisibleEvents);
                    const moreCount = dateEvents.length - maxVisibleEvents;

                    return (
                        <div
                            key={index}
                            onClick={() => onDateClick(day.date)}
                            className={`min-h-[100px] p-1 border border-gray-200 dark:border-gray-700 
                cursor-pointer hover:bg-gray-50 dark:slate-700 
                ${isCurrentDay ? `bg-primary/10 border-primary` : ''}
                ${!day.isCurrentMonth ? `opacity-40` : ''}`}
                        >
                            <div className={`text-right mb-1 ${isCurrentDay ? 'font-bold text-primary' : ''}`}>
                                {day.date.getDate()}
                            </div>
                            <div className="overflow-y-auto max-h-[60px]">
                                {displayEvents.map((event, eventIndex) => (
                                    <CalendarEvent
                                        key={eventIndex}
                                        event={event}
                                        onClick={() => onEventClick(event)}
                                        compact={true}
                                    />
                                ))}
                                {hasMoreEvents && (
                                    <div
                                        className="text-xs p-1 text-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDateClick(day.date);
                                        }}
                                    >
                                        +{moreCount} more
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}