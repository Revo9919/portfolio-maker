"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { createCalendarEvent, updateCalendarEvent, deleteCalendarEvent } from "@/actions/calendar";
import { useConfirmDialog } from "@/components/ui/confirm-dialog";
import { Trash } from "lucide-react";

const emptyEvent = {
    title: "",
    description: "",
    startDate: "",
    startTime: "09:00",
    endDate: "",
    endTime: "10:00",
    allDay: false,
    category: "other",
    location: "",
    color: "#3b82f6",
};

export default function CalendarEventModal({
    isOpen,
    onClose,
    selectedEvent,
    selectedDate,
    onEventAdded
}) {
    const { openConfirmDialog, ConfirmDialog } = useConfirmDialog();
    const [formData, setFormData] = useState(emptyEvent);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState("");

    // Format date as YYYY-MM-DD for input field
    const formatDateForInput = (date) => {
        if (!date) return "";
        const d = new Date(date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
            d.getDate()
        ).padStart(2, "0")}`;
    };

    // Format time as HH:MM for input field
    const formatTimeForInput = (date) => {
        if (!date) return "";
        const d = new Date(date);
        return `${String(d.getHours()).padStart(2, "0")}:${String(
            d.getMinutes()
        ).padStart(2, "0")}`;
    };

    useEffect(() => {
        if (selectedEvent) {
            // Edit mode - populate form with event data
            setFormData({
                title: selectedEvent.title || "",
                description: selectedEvent.description || "",
                startDate: formatDateForInput(selectedEvent.startDate),
                startTime: formatTimeForInput(selectedEvent.startDate),
                endDate: formatDateForInput(selectedEvent.endDate),
                endTime: formatTimeForInput(selectedEvent.endDate),
                allDay: selectedEvent.allDay || false,
                category: selectedEvent.category || "other",
                location: selectedEvent.location || "",
                color: selectedEvent.color || "#3b82f6",
            });
        } else {
            const day = formatDateForInput(selectedDate || new Date());
            setFormData({ ...emptyEvent, startDate: day, endDate: day });
        }
    }, [selectedEvent, selectedDate, isOpen]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        try {
            // Combine date and time into full datetime
            const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
            const endDateTime = new Date(`${formData.endDate}T${formData.endTime}`);

            // Validate dates
            if (endDateTime < startDateTime) {
                setError("End date/time cannot be before start date/time");
                setIsSubmitting(false);
                return;
            }

            const eventData = {
                title: formData.title,
                description: formData.description,
                startDate: startDateTime,
                endDate: endDateTime,
                allDay: formData.allDay,
                category: formData.category,
                location: formData.location,
                color: formData.color
            };

            if (selectedEvent) {
                await updateCalendarEvent(selectedEvent._id, eventData);
            } else {
                await createCalendarEvent(eventData);
            }
            onEventAdded();
            onClose();
        } catch (err) {
            console.error(err);
            setError("The event could not be saved. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!selectedEvent) return;

        const confirmed = await openConfirmDialog({
            title: "Delete Calendar Event",
            description: "Are you sure you want to delete this event? This action cannot be undone.",
            confirmText: "Delete Event",
            cancelText: "Cancel",
            icon: <Trash className="h-6 w-6 text-destructive mr-2" />,
        });

        if (confirmed) {
            setIsDeleting(true);
            setError("");

            try {
                await deleteCalendarEvent(selectedEvent._id);
                onEventAdded();
                onClose();
            } catch (err) {
                console.error(err);
                setError("The event could not be deleted. Please try again.");
            } finally {
                setIsDeleting(false);
            }
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <ConfirmDialog />
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
                <div
                    className="bg-white text-gray-800 dark:bg-slate-800 dark:text-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">
                                {selectedEvent ? "Edit Event" : "Add New Event"}
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-100"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        {error && (
                            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block mb-1 font-medium">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block mb-1 font-medium">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                />
                            </div>

                            <div className="mb-4 flex items-center">
                                <input
                                    type="checkbox"
                                    name="allDay"
                                    id="allDay"
                                    checked={formData.allDay}
                                    onChange={handleChange}
                                    className="mr-2"
                                />
                                <label htmlFor="allDay">All Day Event</label>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block mb-1 font-medium">Start Date</label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                    />
                                </div>
                                {!formData.allDay && (
                                    <div>
                                        <label className="block mb-1 font-medium">Start Time</label>
                                        <input
                                            type="time"
                                            name="startTime"
                                            value={formData.startTime}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block mb-1 font-medium">End Date</label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={formData.endDate}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                    />
                                </div>
                                {!formData.allDay && (
                                    <div>
                                        <label className="block mb-1 font-medium">End Time</label>
                                        <input
                                            type="time"
                                            name="endTime"
                                            value={formData.endTime}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="mb-4">
                                <label className="block mb-1 font-medium">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block mb-1 font-medium">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full p-2 border rounded bg-white border-gray-300 dark:bg-slate-700 dark:border-slate-600"
                                >
                                    <option value="interview">Interview</option>
                                    <option value="application">Application</option>
                                    <option value="networking">Networking</option>
                                    <option value="follow-up">Follow-up</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="mb-6">
                                <label className="block mb-1 font-medium">Color</label>
                                <div className="flex items-center">
                                    <input
                                        type="color"
                                        name="color"
                                        value={formData.color}
                                        onChange={handleChange}
                                        className="h-10 w-10 border-0 p-0"
                                    />
                                    <span className="ml-2">{formData.color}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap justify-between gap-2 mt-8 mb-2">
                                {selectedEvent && (
                                    <Button
                                        type="button"
                                        onClick={handleDelete}
                                        disabled={isSubmitting || isDeleting}
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                        {isDeleting ? "Deleting..." : "Delete"}
                                    </Button>
                                )}

                                <div className="flex gap-2 ml-auto">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={onClose}
                                        disabled={isSubmitting || isDeleting}
                                        className="px-6"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting || isDeleting}
                                        className="bg-primary hover:bg-primary/90 px-6"
                                    >
                                        {isSubmitting ? "Saving..." : selectedEvent ? "Update" : "Create"}
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
