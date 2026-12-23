"use client";
import { localDay } from "@/lib/utils";

import React from "react";
import CalendarEvent from "./event";

export default function UpcomingEvents({ events, onEventClick }) {

    // Format date to display (e.g., "Apr 21")
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric'
        });
    };

    // Format time (e.g., "10:00 AM")
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    // Group events by date
    const groupEventsByDate = (events) => {
        const grouped = {};

        events.forEach(event => {
            const startDate = new Date(event.startDate);
            const dateKey = localDay(startDate);

            if (!grouped[dateKey]) {
                grouped[dateKey] = [];
            }

            grouped[dateKey].push(event);
        });

        // Convert to array and sort by date
        return Object.entries(grouped)
            .map(([dateKey, events]) => ({
                date: new Date(dateKey),
                events: events.sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
            }))
            .sort((a, b) => a.date - b.date);
    };

    const groupedEvents = groupEventsByDate(events);

    if (events.length === 0) {
        return (
            <div className="py-6 text-center text-gray-500 dark:text-gray-400">
                No upcoming events
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {groupedEvents.map((group, groupIndex) => (
                <div key={groupIndex} className="mb-4">
                    <h3 className="font-semibold mb-2">
                        {formatDate(group.date)}
                    </h3>
                    <div className="space-y-2">
                        {group.events.map((event, eventIndex) => (
                            <div
                                key={eventIndex}
                                className="p-3 rounded-lg bg-gray-50 dark:bg-slate-700"
                                onClick={() => onEventClick(event)}
                            >
                                <div className="flex justify-between">
                                    <span className="font-medium">{event.title}</span>
                                    <span>{event.allDay ? 'All day' : formatTime(event.startDate)}</span>
                                </div>
                                {event.location && (
                                    <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                                        {event.location}
                                    </div>
                                )}
                                {event.description && (
                                    <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                                        {event.description.length > 100
                                            ? `${event.description.substring(0, 100)}...`
                                            : event.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}