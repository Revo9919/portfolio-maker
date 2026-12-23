"use client";

import React from "react";

export default function CalendarEvent({ event, onClick, compact = false }) {
    // Get category-based styling
    const getCategoryStyle = (category) => {
        const baseStyles = "rounded py-1 px-2 text-white overflow-hidden";

        const categoryColors = {
            interview: "bg-emerald-600",
            application: "bg-blue-600",
            networking: "bg-purple-600",
            "follow-up": "bg-amber-600",
            other: "bg-gray-600"
        };

        // If event has custom color, use it, otherwise use category color
        const bgColor = event.color ?
            { backgroundColor: event.color } :
            { className: categoryColors[category] || categoryColors.other };

        return { baseStyles, bgColor };
    };

    const { baseStyles, bgColor } = getCategoryStyle(event.category);

    // Format time (e.g., "10:00 AM")
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleClick = (e) => {
        e.stopPropagation();
        onClick(event);
    };

    return (
        <div
            className={`${baseStyles} mb-1 cursor-pointer hover:opacity-90 transition-opacity`}
            style={typeof bgColor.backgroundColor !== "undefined" ? bgColor : {}}
            onClick={handleClick}
        >
            <div className={`font-medium ${compact ? "text-xs truncate" : "text-sm"}`}>
                {event.title}
            </div>
            {!compact && !event.allDay && (
                <div className="text-xs opacity-90">
                    {formatTime(event.startDate)}
                    {event.location && ` • ${event.location}`}
                </div>
            )}
        </div>
    );
}