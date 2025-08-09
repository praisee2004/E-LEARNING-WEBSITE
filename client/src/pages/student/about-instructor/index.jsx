import { Link } from "react-router-dom";

export default function AboutInstructorEntry() {
  return (
    <div>
      <Link to="/student/about-instructor/all" className="mb-4 inline-block">
        About Instructors
      </Link>
    </div>
  );
}

export function StudentAboutInstructor() {
  const { instructorId } = useParams();
  return <AboutInstructor instructorId={instructorId} courses={[]} readOnly />;
} 


// export default AllInstructors;