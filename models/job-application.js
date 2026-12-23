import mongoose, { Schema, model } from "mongoose";

// Interview schema to track interview details
const InterviewSchema = new Schema({
  date: String,
  time: String,
  type: String, // Phone, Video, In-person
  notes: String,
  completed: {
    type: Boolean,
    default: false
  }
});

// Follow-up schema to track communication
const FollowUpSchema = new Schema({
  date: String,
  method: String, // Email, Phone, LinkedIn
  notes: String,
  response: String,
});

const JobApplicationSchema = new Schema(
  {
    userEmail: {
      type: String,
      required: true,
      index: true, // Add index for performance on queries
    },
    jobTitle: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    location: String,
    jobDescription: String,
    jobUrl: String,
    salary: String,
    applicationDate: String,
    status: {
      type: String,
      enum: ["Applied", "Interviewing", "Offered", "Rejected", "Withdrawn"],
      default: "Applied",
    },
    contactName: String,
    contactEmail: String,
    contactPhone: String,
    resumeUsed: {
      type: Schema.Types.ObjectId,
      ref: "Resume"
    },
    coverLetterUsed: {
      type: Schema.Types.ObjectId,
      ref: "CoverLetter"
    },
    interviews: [InterviewSchema],
    followUps: [FollowUpSchema],
    notes: String,
    priority: {
      type: Number,
      default: 3, // 1-5 scale, 1 being highest priority
    }
  },
  { timestamps: true }
);

// Add compound index for efficient user-based queries
JobApplicationSchema.index({ userEmail: 1, status: 1 });

const JobApplication = mongoose.models.JobApplication || model("JobApplication", JobApplicationSchema);
export default JobApplication;