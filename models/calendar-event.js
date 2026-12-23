import mongoose from 'mongoose';

const CalendarEventSchema = new mongoose.Schema(
    {
        userEmail: {
            type: String,
            required: true,
            index: true // Added index for better query performance
        },
        title: {
            type: String,
            required: [true, 'Please provide an event title'],
            maxlength: [100, 'Title cannot be more than 100 characters'],
        },
        description: {
            type: String,
            maxlength: [500, 'Description cannot be more than 500 characters'],
        },
        startDate: {
            type: Date,
            required: [true, 'Please provide a start date and time'],
        },
        endDate: {
            type: Date,
            required: [true, 'Please provide an end date and time'],
        },
        allDay: {
            type: Boolean,
            default: false,
        },
        category: {
            type: String,
            enum: ['interview', 'application', 'networking', 'follow-up', 'other'],
            default: 'other',
        },
        location: {
            type: String,
            maxlength: [200, 'Location cannot be more than 200 characters'],
        },
        color: {
            type: String,
            default: '#3b82f6', // Default blue color
        },
        // userId field removed to fully align with Resume pattern
        relatedJob: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Job',
        },
        notifications: [{
            type: {
                type: String,
                enum: ['email', 'app'],
                required: true,
            },
            time: {
                type: Number, // Minutes before event
                required: true,
            },
            sent: {
                type: Boolean,
                default: false,
            },
        }],
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.CalendarEvent || mongoose.model('CalendarEvent', CalendarEventSchema);