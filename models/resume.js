import mongoose, { Schema, model } from "mongoose";

const ExperienceSchema = new Schema({
  title: String,
  company: String,
  address: String,
  startDate: String,
  endDate: String,
  summary: String,
});

const EducationSchema = new Schema({
  name: String,
  address: String,
  qualification: String,
  year: String,
});

const SkillSchema = new Schema({
  name: String,
  level: String,
});

// New schemas for additional sections
const ProjectExperienceSchema = new Schema({
  title: String,
  organization: String,
  location: String,
  startDate: String,
  endDate: String,
  description: String,
});

const LeadershipExperienceSchema = new Schema({
  title: String,
  organization: String,
  location: String,
  startDate: String,
  endDate: String,
  description: String,
});

const CustomSectionSchema = new Schema({
  title: String,
  content: String,
});

const ResumeSchema = new Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },
    title: String,
    name: String,
    job: String,
    address: String,
    phone: String,
    email: String,
    linkedin: String,
    themeColor: {
      type: String,
      default: "#3b82f6" // Default blue color
    },
    summary: String,
    experience: [ExperienceSchema],
    education: [EducationSchema],
    skills: [SkillSchema],
    projectExperience: [ProjectExperienceSchema],
    leadershipExperience: [LeadershipExperienceSchema],
    customSection: CustomSectionSchema,
    interests: [String],
  },
  { timestamps: true }
);

const Resume = mongoose.models.Resume || model("Resume", ResumeSchema);
export default Resume;
