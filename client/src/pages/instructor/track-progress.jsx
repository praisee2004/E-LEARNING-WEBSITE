import { useParams } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { fetchCourseStudentProgressService } from "@/services";
import axios from "axios";

export default function TrackStudentProgressPage() {
  const { courseId } = useParams();
  const [progressList, setProgressList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courseName, setCourseName] = useState("");

  useEffect(() => {
    async function fetchProgress() {
      setLoading(true);
      const response = await fetchCourseStudentProgressService(courseId);
      if (response?.success) {
        setProgressList(response.data);
      }
      setLoading(false);
    }
    async function fetchCourseName() {
      try {
        const { data } = await axios.get(`/instructor/course/get/details/${courseId}`);
        if (data?.success) setCourseName(data.data.title);
      } catch {}
    }
    if (courseId) {
      fetchProgress();
      fetchCourseName();
    }
  }, [courseId]);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background py-8">
      <Card className="w-full max-w-4xl shadow-2xl border-0">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-xl p-6">
          <CardTitle className="text-white text-2xl font-bold mb-1">Track Student Progress</CardTitle>
          <CardDescription className="text-white/90 text-lg font-medium">
            {courseName ? (
              <span>Course: <span className="font-semibold">{courseName}</span></span>
            ) : (
              <span>Course ID: <span className="font-mono">{courseId}</span></span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          {loading ? (
            <div className="text-center text-lg text-gray-500">Loading...</div>
          ) : progressList.length === 0 ? (
            <div className="text-center text-gray-500">No student progress data found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-2">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 text-base">
                    <th className="p-3 rounded-l-xl text-left">Student Name</th>
                    <th className="p-3 text-left">Email</th>
                    <th className="p-3 text-center">Completed</th>
                    <th className="p-3 text-center">Completion Date</th>
                    <th className="p-3 rounded-r-xl text-center">Lectures Viewed</th>
                  </tr>
                </thead>
                <tbody>
                  {progressList.map((student, idx) => (
                    <tr key={student.userId} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="p-3 font-medium text-gray-900 rounded-l-xl">{student.userName}</td>
                      <td className="p-3 text-gray-700">{student.userEmail}</td>
                      <td className="p-3 text-center">
                        {student.completed ? (
                          <span className="inline-block px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-semibold">Yes</span>
                        ) : (
                          <span className="inline-block px-2 py-1 rounded bg-red-100 text-red-700 text-xs font-semibold">No</span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {student.completionDate ? new Date(student.completionDate).toLocaleString() : <span className="text-gray-400">-</span>}
                      </td>
                      <td className="p-3 text-center rounded-r-xl">
                        <span className="inline-block px-2 py-1 rounded bg-blue-100 text-blue-700 text-xs font-semibold">
                          {student.lecturesProgress ? student.lecturesProgress.filter(l => l.viewed).length : 0}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 