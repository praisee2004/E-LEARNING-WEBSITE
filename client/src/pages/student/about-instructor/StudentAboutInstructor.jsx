import { useParams } from "react-router-dom";
import AboutInstructor from "@/components/instructor-view/AboutInstructor";
import { useEffect, useState } from "react";
import { fetchCoursesByInstructorIdService } from "@/services";

export default function StudentAboutInstructor() {
  const { instructorId } = useParams();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function fetchCourses() {
      if (instructorId) {
        const response = await fetchCoursesByInstructorIdService(instructorId);
        if (response?.success) setCourses(response.data);
      }
    }
    fetchCourses();
  }, [instructorId]);

  return <AboutInstructor instructorId={instructorId} courses={courses} readOnly />;
} 