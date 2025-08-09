"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
// import { div } from "@/components/ui/div"
import { AuthContext } from "@/context/auth-context"
import { StudentContext } from "@/context/student-context"
import { fetchStudentBoughtCoursesService } from "@/services"
import { Play, BookOpen, User, GraduationCap, Target } from "lucide-react"
import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function StudentCoursesPage() {
  const { auth } = useContext(AuthContext)
  const { studentBoughtCoursesList, setStudentBoughtCoursesList } = useContext(StudentContext)
  const navigate = useNavigate()

  async function fetchStudentBoughtCourses() {
    const response = await fetchStudentBoughtCoursesService(auth?.user?._id)
    if (response?.success) {
      setStudentBoughtCoursesList(response?.data)
    }
    console.log(response)
  }

  useEffect(() => {
    fetchStudentBoughtCourses()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(71, 85, 105, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(71, 85, 105, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          ></div>
        </div>
        <div className="absolute top-32 right-20 w-96 h-96 bg-gradient-radial from-slate-200/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-radial from-slate-300/15 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 animate-slide-up">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-slate-600" />
            </div>
            <h1 className="text-4xl font-light text-slate-900 tracking-tight">My Courses</h1>
          </div>
          <p className="text-xl text-slate-600 font-light">
            Access your enrolled courses and continue your learning journey
          </p>
        </div>

        {/* Course Stats */}
        {studentBoughtCoursesList && studentBoughtCoursesList.length > 0 && (
          <div className="mb-8">
            <Card className="bg-gradient-to-r from-slate-50 to-slate-100 border-slate-200 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-500 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600">Total Enrolled Courses</p>
                      <p className="text-3xl font-bold text-slate-900">{studentBoughtCoursesList.length}</p>
                    </div>
                  </div>
                  <div className="bg-slate-200 text-slate-700 border-0 px-4 py-2 rounded-lg">Active Learner</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Course Grid */}
        {studentBoughtCoursesList && studentBoughtCoursesList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {studentBoughtCoursesList.map((course, index) => (
              <Card
                key={course.id}
                className="bg-white/70 backdrop-blur-sm border border-slate-200/60 hover:border-slate-300/70 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl group animate-scale-in overflow-hidden h-full flex flex-col min-h-[420px]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image Container - Increased Height */}
                <div className="relative overflow-hidden h-56 flex-shrink-0">
                  <div className="w-full h-full bg-slate-100 rounded-t-lg overflow-hidden flex items-center justify-center">
                    <img
                      src={course?.courseImage || "/placeholder.svg?height=200&width=300"}
                      alt={course?.title}
                      className="w-full h-full object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                      style={{ aspectRatio: '16/9', objectFit: 'cover', width: '100%', height: '100%' }}
                      onError={e => { e.target.onerror = null; e.target.src = '/placeholder.svg?height=200&width=300'; }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent"></div>

                  {/* Enrolled Badge */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-green-50/90 backdrop-blur-sm border border-green-200 text-green-700 font-medium rounded-full px-3 py-1 text-xs shadow-sm transition-all duration-200 hover:bg-green-100/90">
                      Enrolled
                    </div>
                  </div>
                </div>

                {/* Content Container - More Padding */}
                <CardContent className="p-7 flex-grow flex flex-col">
                  <div className="space-y-3 flex-grow">
                    <div className="flex-grow">
                      <h3 className="font-semibold text-sm text-slate-900 mb-3 line-clamp-2 leading-tight group-hover:text-slate-700 transition-colors min-h-[3.5rem]">
                        {course?.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-slate-600 mt-4">
                        <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-3 h-3 text-slate-500" />
                        </div>
                        <span className="truncate">{course?.instructorName}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Footer - More Padding */}
                <CardFooter className="p-7 pt-0 flex-shrink-0">
                  <div className="w-full space-y-3">
                    <Button
                      onClick={() => navigate(`/course-progress/${course?.courseId}`)}
                      className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white transition-all duration-200 group-hover:shadow-lg rounded-lg font-medium"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Start Learning
                    </Button>
                    <Button
                      onClick={() => navigate(`/student/about-instructor/${course.instructorId}`)}
                      variant="outline"
                      className="w-full h-9 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-700 hover:border-slate-300 transition-all duration-200 rounded-lg text-sm"
                    >
                      About Instructor
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-28 h-28 mx-auto mb-8 bg-gradient-to-br from-slate-100 to-slate-200 rounded-3xl flex items-center justify-center shadow-lg">
              <BookOpen className="w-14 h-14 text-slate-400" />
            </div>
            <h3 className="text-3xl font-light text-slate-700 mb-4">No Courses Found</h3>
            <p className="text-slate-500 mb-10 max-w-lg mx-auto leading-relaxed text-lg">
              You haven't enrolled in any courses yet. Start your learning journey by exploring our comprehensive course
              catalog and discover new skills.
            </p>
            <Button
              onClick={() => navigate("/courses")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Target className="w-5 h-5 mr-3" />
              Browse Courses
            </Button>
          </div>
        )}

        {/* Learning Motivation */}
        {studentBoughtCoursesList && studentBoughtCoursesList.length > 0 && (
          <Card className="mt-12 bg-gradient-to-r from-slate-50 via-white to-slate-100 border-slate-200 shadow-lg animate-slide-up">
            <CardContent className="p-8">
              <div className="flex items-start space-x-5">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">Keep Learning!</h3>
                  <p className="text-slate-700 leading-relaxed">
                    You have <span className="font-semibold text-slate-900">{studentBoughtCoursesList.length}</span> course{studentBoughtCoursesList.length !== 1 ? "s" : ""}{" "}
                    ready to explore. Consistent learning leads to mastery. Take the next step in your educational
                    journey today and unlock your potential.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default StudentCoursesPage