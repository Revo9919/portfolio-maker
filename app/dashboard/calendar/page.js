"use client";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CalendarGrid from "@/components/calendar/calendar-grid";
import CalendarEventModal from "@/components/calendar/event-modal";
import UpcomingEvents from "@/components/calendar/upcoming-events";
import { getUserCalendarEvents } from "@/actions/calendar";

export default function CalendarDashboard() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [upcoming, setUpcoming] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [error, setError] = useState("");

    const currentMonth = currentDate.toLocaleString('default', { month: 'long' });
    const currentYear = currentDate.getFullYear();

    const loadEvents = useCallback(async () => {
        setIsLoading(true);
        setError("");
        try {
            const today = new Date();
            const [monthEvents, upcomingEvents] = await Promise.all([
                // Half a month on each side covers the days of the neighbouring months in the grid.
                getUserCalendarEvents({
                    startDate: new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 15),
                    endDate: new Date(currentDate.getFullYear(), currentDate.getMonth() + 2, 15),
                }),
                getUserCalendarEvents({
                    startDate: today,
                    endDate: new Date(today.getFullYear() + 1, today.getMonth(), today.getDate()),
                }),
            ]);
            setEvents(monthEvents);
            setUpcoming(upcomingEvents.slice(0, 5));
        } catch (err) {
            console.error(err);
            setError("The events could not be loaded. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [currentDate]);

    useEffect(() => {
        loadEvents();
    }, [loadEvents]);

    // Navigate to previous month
    const goToPrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    // Navigate to next month
    const goToNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    // Go to today
    const goToToday = () => {
        setCurrentDate(new Date());
    };

    // Handle date click - opens modal to add event on that date
    const handleDateClick = (date) => {
        setSelectedDate(date);
        setSelectedEvent(null);
        setIsModalOpen(true);
    };

    // Handle event click - opens modal to edit event
    const handleEventClick = (event) => {
        setSelectedEvent(event);
        setSelectedDate(null);
        setIsModalOpen(true);
    };

    // Add new event button click
    const handleAddEvent = () => {
        setSelectedEvent(null);
        setSelectedDate(new Date());
        setIsModalOpen(true);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    Calendar
                </h1>
                <div className="flex gap-4">
                    <Link href="/dashboard">
                        <Button variant="outline">Back to Dashboard</Button>
                    </Link>
                    <Button
                        className="bg-primary hover:bg-primary/90"
                        onClick={handleAddEvent}
                    >
                        Add Event
                    </Button>
                </div>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                    <button
                        className="ml-2 font-bold"
                        onClick={() => setError("")}
                    >
                        ×
                    </button>
                </div>
            )}

            <div className="rounded-lg shadow-md bg-white dark:bg-slate-800 p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                        {currentMonth} {currentYear}
                    </h2>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={goToPrevMonth}>&lt; Prev</Button>
                        <Button variant="outline" size="sm" onClick={goToToday}>Today</Button>
                        <Button variant="outline" size="sm" onClick={goToNextMonth}>Next &gt;</Button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="py-20 text-center">Loading calendar...</div>
                ) : (
                    <CalendarGrid
                        currentDate={currentDate}
                        events={events}
                        onDateClick={handleDateClick}
                        onEventClick={handleEventClick}
                    />
                )}
            </div>

            <div className="rounded-lg shadow-md bg-white dark:bg-slate-800 p-6">
                <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
                    Upcoming Events
                </h2>
                <div>
                    {isLoading ? (
                        <div className="py-4 text-center">Loading events...</div>
                    ) : (
                        <UpcomingEvents
                            events={upcoming}
                            onEventClick={handleEventClick}
                        />
                    )}
                </div>
            </div>

            {/* Event Modal */}
            <CalendarEventModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                selectedEvent={selectedEvent}
                selectedDate={selectedDate}
                onEventAdded={loadEvents}
            />
        </div>
    );
}
