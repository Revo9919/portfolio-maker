import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    job_title: {
        type: String,
        required: true,
    },
    role: {
        type: String,
    },
    experience: {
        type: String,
    },
    qualifications: {
        type: String,
    },
    salary_range: {
        type: String,
    },
    country: {
        type: String,
    },
    skills: {
        type: String,
    },
}, { timestamps: true });

export default mongoose.models.Job || mongoose.model("Job", jobSchema);