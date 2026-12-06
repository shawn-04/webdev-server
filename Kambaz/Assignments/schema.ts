import mongoose from "mongoose";
// Dates stay strings (YYYY-MM-DD) so the editor's date inputs read them directly.
const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    course: String,
    description: String,
    points: Number,
    dueDate: String,
    availableDate: String,
    untilDate: String,
  },
  { collection: "assignments" },
);
export default assignmentSchema;
