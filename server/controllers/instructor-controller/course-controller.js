const Course = require("../../models/Course");
const Progress = require("../../models/CourseProgress");
const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
const fs = require('fs');
const path = require('path');
const profilesPath = path.join(__dirname, '../../instructorProfiles.json');
const InstructorProfile = require("../../models/InstructorProfile");

function readAllProfiles() {
  if (!fs.existsSync(profilesPath)) return {};
  return JSON.parse(fs.readFileSync(profilesPath, 'utf-8'));
}

function writeAllProfiles(profiles) {
  fs.writeFileSync(profilesPath, JSON.stringify(profiles, null, 2));
}

const addNewCourse = async (req, res) => {
  try {
    const courseData = req.body;
    const newlyCreatedCourse = new Course(courseData);
    const saveCourse = await newlyCreatedCourse.save();

    if (saveCourse) {
      res.status(201).json({
        success: true,
        message: "Course saved successfully",
        data: saveCourse,
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const getAllCourses = async (req, res) => {
  try {
    
    
    console.log(req.user._id)
    const userID = req.user._id;
    const coursesList = await Course.find({instructorId: userID});

    res.status(200).json({
      success: true,
      data: coursesList,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const getCourseDetailsByID = async (req, res) => {
  try {
    const { id } = req.params;
    const courseDetails = await Course.findById(id);

    if (!courseDetails) {
      return res.status(404).json({
        success: false,
        message: "Course not found!",
      });
    }

    res.status(200).json({
      success: true,
      data: courseDetails,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const updateCourseByID = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedCourseData = req.body;

    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      updatedCourseData,
      { new: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

// Get all students' progress for a course
const getCourseStudentProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    // Fetch the course to get enrolled students
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }
    // Fetch all progress docs for this course
    const progresses = await Progress.find({ courseId });
    // Map userId to progress
    const progressMap = {};
    progresses.forEach(p => { progressMap[p.userId] = p; });
    // Get all userIds for enrolled students
    const enrolledStudentIds = course.students.map(s => s.studentId);
    // Fetch user info for all enrolled students
    const users = await User.find({ _id: { $in: enrolledStudentIds } });
    const userMap = {};
    users.forEach(u => { userMap[u._id] = u; });
    // Build result for all enrolled students
    const result = course.students.map(s => {
      const progress = progressMap[s.studentId];
      return {
        userId: s.studentId,
        userName: userMap[s.studentId]?.userName || s.studentName || "",
        userEmail: userMap[s.studentId]?.userEmail || s.studentEmail || "",
        completed: progress ? progress.completed : false,
        completionDate: progress ? progress.completionDate : null,
        lecturesProgress: progress ? progress.lecturesProgress : [],
      };
    });
    res.status(200).json({ success: true, data: result });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Some error occured!" });
  }
};

const resetPassword = async (req, res) => {
  const { userEmail, newPassword, otp } = req.body;
  try {
    const user = await User.findOne({ userEmail });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (
      !user.resetPasswordOTP ||
      user.resetPasswordOTP !== otp ||
      user.resetPasswordOTPExpiry < Date.now()
    ) {
      return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
    }
    const hashPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashPassword;
    user.resetPasswordOTP = undefined;
    user.resetPasswordOTPExpiry = undefined;
    await user.save();
    return res.status(200).json({ success: true, message: "Password reset successfully!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error resetting password", error: error.message });
  }
};

const requestPasswordReset = async (req, res) => {
  const { userEmail } = req.body;
  const user = await User.findOne({ userEmail });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.resetPasswordOTP = otp;
  user.resetPasswordOTPExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes
  await user.save();

  // Send OTP via email
  await transporter.sendMail({
    from: '"LMS Support" <yourgmail@gmail.com>', // sender address
    to: userEmail,
    subject: "Your LMS Password Reset OTP",
    text: `Your OTP for password reset is: ${otp}`,
    html: `<p>Your OTP for password reset is: <b>${otp}</b></p>`,
  });

  return res.json({ success: true, message: "OTP sent to your email" });
};

const getInstructorProfile = async (req, res) => {
  const instructorId = req.query.instructorId;
  if (!instructorId) return res.status(400).json({ success: false, message: "Missing instructorId" });
  try {
    const user = await User.findById(instructorId);
    if (!user) return res.status(404).json({ success: false, message: "Instructor not found" });
    const profile = await InstructorProfile.findOne({ instructorId });
    res.json({
      success: true,
      data: {
        userName: user.userName,
        userEmail: user.userEmail,
        about: profile?.about || "",
        studies: profile?.studies || "",
        profilePic: profile?.profilePic || ""
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const updateInstructorProfile = async (req, res) => {
  const instructorId = req.query.instructorId;
  if (!instructorId) return res.status(400).json({ success: false, message: "Missing instructorId" });
  const { about, studies, profilePic } = req.body;
  try {
    const user = await User.findById(instructorId);
    if (!user) return res.status(404).json({ success: false, message: "Instructor not found" });
    const profile = await InstructorProfile.findOneAndUpdate(
      { instructorId },
      { about, studies, profilePic },
      { new: true, upsert: true }
    );
    res.json({
      success: true,
      data: {
        userName: user.userName,
        userEmail: user.userEmail,
        about: profile.about,
        studies: profile.studies,
        profilePic: profile.profilePic
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const getAllInstructors = async (req, res) => {
  try {
    const instructors = await User.find({ role: 'instructor' }, '_id userName userEmail');
    res.json({ success: true, data: instructors });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getCoursesByInstructorId = async (req, res) => {
  try {
    const { instructorId } = req.params;
    const courses = await Course.find({ instructorId });
    res.status(200).json({ success: true, data: courses });
  } catch (e) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  addNewCourse,
  getAllCourses,
  updateCourseByID,
  getCourseDetailsByID,
  getCourseStudentProgress,
  resetPassword,
  requestPasswordReset,
  getInstructorProfile,
  updateInstructorProfile,
  getAllInstructors,
  getCoursesByInstructorId,
};