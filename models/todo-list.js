import mongoose, { Schema, model } from "mongoose";

const MilestoneSchema = new Schema({
  description: String,
  completed: Boolean,
  deadline: Date,
});

const TodoListSchema = new Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },
    title: {
      type: String, 
      required: true,
    },
    description: String,
    targetDate: Date,
    category: String,
    progress: {
      type: Number,
      default: 0,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Not Started", "In Progress", "Completed"],
      default: "Not Started",
    },
    milestones: [MilestoneSchema],
    resources: [{
      title: String,
      link: String,
      type: { type: String }, // a plain "type: String" would make Mongoose expect a list of texts
    }],
    notes: String,
  },
  { timestamps: true }
);

const TodoList = mongoose.models.TodoList || model("TodoList", TodoListSchema);
export default TodoList;