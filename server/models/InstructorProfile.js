const mongoose = require("mongoose");

const InstructorProfileSchema = new mongoose.Schema({
  instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  about: { type: String, default: "" },
  studies: { type: String, default: "" },
  profilePic: { type: String, default: "" }
});

module.exports = mongoose.model("InstructorProfile", InstructorProfileSchema); 