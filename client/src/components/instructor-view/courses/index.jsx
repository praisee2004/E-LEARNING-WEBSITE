"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config"
import { InstructorContext } from "@/context/instructor-context"
import { Delete, Edit, Plus, Users, DollarSign, BookOpen, TrendingUp, Calendar, Sparkles } from "lucide-react"
import { useContext } from "react"
import { useNavigate } from "react-router-dom"

function InstructorCourses({ listOfCourses }) {
  const navigate = useNavigate()
  const { setCurrentEditedCourseId, setCourseLandingFormData, setCourseCurriculumFormData } =
    useContext(InstructorContext)

  const handleCreateNewCourse = () => {
    setCurrentEditedCourseId(null)
    setCourseLandingFormData(courseLandingInitialFormData)
    setCourseCurriculumFormData(courseCurriculumInitialFormData)
    navigate("/instructor/create-new-course")
  }

  const handleEditCourse = (courseId) => {
    navigate(`/instructor/edit-course/${courseId}`)
  }

  const getTotalRevenue = () => {
    return (
      listOfCourses?.reduce((total, course) => {
        return total + (course?.students?.length || 0) * (course?.pricing || 0)
      }, 0) || 0
    )
  }

  const getTotalStudents = () => {
    return (
      listOfCourses?.reduce((total, course) => {
        return total + (course?.students?.length || 0)
      }, 0) || 0
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getStatusColor = (course) => {
    const studentCount = course?.students?.length || 0
    if (studentCount === 0) return "bg-gray-100 text-gray-800"
    if (studentCount < 10) return "bg-yellow-100 text-yellow-800"
    if (studentCount < 50) return "bg-blue-100 text-blue-800"
    return "bg-green-100 text-green-800"
  }

  const getStatusText = (course) => {
    const studentCount = course?.students?.length || 0
    if (studentCount === 0) return "No Enrollments"
    if (studentCount < 10) return "Getting Started"
    if (studentCount < 50) return "Growing"
    return "Popular"
  }

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">My Courses</h1>
          </div>
          <p className="text-gray-600">Manage and track your course performance</p>
        </div>

        <Button
          onClick={handleCreateNewCourse}
          className="btn-gradient text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Course
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Courses</p>
                <p className="text-3xl font-bold text-blue-900">{listOfCourses?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Total Students</p>
                <p className="text-3xl font-bold text-green-900">{getTotalStudents()}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Total Revenue</p>
                <p className="text-3xl font-bold text-purple-900">${getTotalRevenue()}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courses Table */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">Course Performance</CardTitle>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <Sparkles className="w-3 h-3 mr-1" />
              {listOfCourses?.length || 0} Active
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {listOfCourses && listOfCourses.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50 hover:bg-gray-50/80 transition-colors">
                    <TableHead className="font-semibold text-gray-700 py-4">Course Details</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700">Students</TableHead>
                    <TableHead className="font-semibold text-gray-700">Revenue</TableHead>
                    <TableHead className="font-semibold text-gray-700">Created</TableHead>
                    <TableHead className="text-right font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listOfCourses.map((course, index) => (
                    <TableRow
                      key={course._id}
                      className="hover:bg-purple-50/50 transition-all duration-200 animate-scale-in border-b border-gray-100"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {/* Course Details */}
                      <TableCell className="py-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                            {course?.image ? (
                              <img
                                src={course.image || "/placeholder.svg"}
                                alt={course.title}
                                className="w-full h-full object-cover rounded-xl"
                              />
                            ) : (
                              <BookOpen className="w-8 h-8 text-white" />
                            )}
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-semibold text-gray-900 text-lg leading-tight">{course?.title}</h3>
                            <p className="text-sm text-gray-600">
                              {course?.category?.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())} •{" "}
                              {course?.level?.charAt(0).toUpperCase() + course?.level?.slice(1)}
                            </p>
                            <div className="flex items-center space-x-2">
                              <div className="text-xs bg-gray-50">
                                ${course?.pricing}
                              </div>
                              <div  className="text-xs bg-blue-50 text-blue-700">
                                {course?.curriculum?.length || 0} Lectures
                              </div>
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        {/* <Badge className={`${getStatusColor(course)} border-0 font-medium`}> */}
                          {getStatusText(course)}
                        {/* </Badge> */}
                      </TableCell>

                      {/* Students */}
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="font-semibold text-gray-900">{course?.students?.length || 0}</span>
                        </div>
                      </TableCell>

                      {/* Revenue */}
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4 text-green-500" />
                          <span className="font-semibold text-green-700">
                            ${(course?.students?.length || 0) * (course?.pricing || 0)}
                          </span>
                        </div>
                      </TableCell>

                      {/* Created Date */}
                      <TableCell>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{course?.date ? formatDate(course.date) : "N/A"}</span>
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right space-y-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="mr-2"
                          onClick={() => handleEditCourse(course._id)}
                        >
                          <Edit className="w-4 h-4 mr-1" /> Edit
                        </Button>
                        {/* Add Track Student Progress button */}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-2 text-blue-600 hover:text-blue-800"
                          onClick={() => navigate(`/instructor/track-progress/${course._id}`)}
                        >
                          <TrendingUp className="w-4 h-4 mr-1" /> Track Student Progress
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-16 px-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-purple-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Courses Yet</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Start your teaching journey by creating your first course. Share your knowledge and expertise with
                students worldwide.
              </p>
              <Button
                onClick={handleCreateNewCourse}
                className="btn-gradient text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Course
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      {listOfCourses && listOfCourses.length > 0 && (
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-indigo-900">Ready to expand your teaching?</h3>
                  <p className="text-sm text-indigo-700">
                    Create more courses to reach more students and increase your revenue.
                  </p>
                </div>
              </div>
              <Button
                onClick={handleCreateNewCourse}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl transition-all duration-200"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Course
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default InstructorCourses
