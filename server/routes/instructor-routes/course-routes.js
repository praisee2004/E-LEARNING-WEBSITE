const express = require("express");
const {
  addNewCourse,
  getAllCourses,
  getCourseDetailsByID,
  updateCourseByID,
  getCourseStudentProgress,
  getInstructorProfile,
  updateInstructorProfile,
  getAllInstructors,
  getCoursesByInstructorId,
} = require("../../controllers/instructor-controller/course-controller");
const authenticate = require("../../middleware/auth-middleware");
const router = express.Router();

router.post("/add", addNewCourse);
router.get("/get", authenticate, getAllCourses);
router.get("/get/details/:id", getCourseDetailsByID);
router.put("/update/:id", updateCourseByID);
router.get("/progress/:courseId", getCourseStudentProgress);
router.get("/profile", getInstructorProfile);
router.put("/profile", updateInstructorProfile);
router.get("/all-instructors", getAllInstructors);
router.get("/by-instructor/:instructorId", getCoursesByInstructorId);

module.exports = router;
