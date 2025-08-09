"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  Users,
  BookOpen,
  TrendingUp,
  Award,
  Star,
  Target,
  Sparkles,
  BarChart3,
  PieChart,
  Activity,
  Mail,
  User,
} from "lucide-react"
import { useMemo } from "react"

function InstructorDashboard({ listOfCourses }) {
  const dashboardData = useMemo(() => {
    if (!listOfCourses || listOfCourses.length === 0) {
      return {
        totalStudents: 0,
        totalProfit: 0,
        totalCourses: 0,
        averageRating: 0,
        studentList: [],
        coursePerformance: [],
        revenueByCategory: [],
        monthlyStats: [],
      }
    }

    const { totalStudents, totalProfit, studentList, coursePerformance } = listOfCourses.reduce(
      (acc, course) => {
        const studentCount = course.students?.length || 0
        const revenue = (course.pricing || 0) * studentCount

        acc.totalStudents += studentCount
        acc.totalProfit += revenue

        // Course performance data
        acc.coursePerformance.push({
          title: course.title,
          students: studentCount,
          revenue: revenue,
          category: course.category || "uncategorized",
          level: course.level || "beginner",
          lectures: course.curriculum?.length || 0,
          pricing: course.pricing || 0,
        })

        // Student list
        if (course.students) {
          course.students.forEach((student) => {
            acc.studentList.push({
              courseTitle: course.title,
              studentName: student.studentName,
              studentEmail: student.studentEmail,
              enrollmentDate: student.enrollmentDate || new Date().toISOString(),
              courseCategory: course.category || "uncategorized",
            })
          })
        }

        return acc
      },
      {
        totalStudents: 0,
        totalProfit: 0,
        studentList: [],
        coursePerformance: [],
      },
    )

    // Revenue by category
    const categoryRevenue = {}
    coursePerformance.forEach((course) => {
      const category = course.category.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())
      categoryRevenue[category] = (categoryRevenue[category] || 0) + course.revenue
    })

    const revenueByCategory = Object.entries(categoryRevenue).map(([category, revenue]) => ({
      category,
      revenue,
      percentage: totalProfit > 0 ? ((revenue / totalProfit) * 100).toFixed(1) : 0,
    }))

    return {
      totalStudents,
      totalProfit,
      totalCourses: listOfCourses.length,
      averageRating: 4.8, // Mock data - you can calculate from actual ratings
      studentList,
      coursePerformance: coursePerformance.sort((a, b) => b.students - a.students),
      revenueByCategory: revenueByCategory.sort((a, b) => b.revenue - a.revenue),
    }
  }, [listOfCourses])

  const statsCards = [
    {
      title: "Total Revenue",
      value: `$${dashboardData.totalProfit.toLocaleString()}`,
      icon: DollarSign,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      textColor: "text-green-700",
    },
    {
      title: "Total Students",
      value: dashboardData.totalStudents.toLocaleString(),
      icon: Users,
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      textColor: "text-blue-700",
    },
    {
      title: "Active Courses",
      value: dashboardData.totalCourses.toString(),
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      textColor: "text-purple-700",
    },
    {
      title: "Average Rating",
      value: dashboardData.averageRating.toFixed(1),
      icon: Star,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      textColor: "text-yellow-700",
    },
  ]

  const getPerformanceColor = (students) => {
    if (students >= 50) return "text-green-600 bg-green-100"
    if (students >= 20) return "text-blue-600 bg-blue-100"
    if (students >= 5) return "text-yellow-600 bg-yellow-100"
    return "text-gray-600 bg-gray-100"
  }

  const getPerformanceLabel = (students) => {
    if (students >= 50) return "Excellent"
    if (students >= 20) return "Good"
    if (students >= 5) return "Average"
    return "New"
  }

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900">Dashboard Overview</h1>
        </div>
        <p className="text-gray-600">Track your teaching performance and student engagement</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <Card
            key={index}
            className={`bg-gradient-to-br ${stat.bgColor} border-0 shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Course Performance Chart */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-900">Course Performance</CardTitle>
              </div>
              <div className="bg-purple-100 text-purple-800">Top Performers</div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {dashboardData.coursePerformance.slice(0, 5).map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xs">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{course.title}</p>
                        <p className="text-xs text-gray-500">
                          {course.students} students • ${course.revenue}
                        </p>
                      </div>
                    </div>
                    <div className={`text-xs ${getPerformanceColor(course.students)}`}>
                      {getPerformanceLabel(course.students)}
                    </div>
                  </div>
                  <Progress
                    value={dashboardData.totalStudents > 0 ? (course.students / dashboardData.totalStudents) * 100 : 0}
                    className="h-2"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Distribution */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <PieChart className="w-4 h-4 text-white" />
                </div>
                <CardTitle className="text-xl text-gray-900">Revenue by Category</CardTitle>
              </div>
              <div className="bg-green-100 text-green-800">Distribution</div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {dashboardData.revenueByCategory.slice(0, 5).map((category, index) => {
                const colors = [
                  "from-blue-500 to-indigo-500",
                  "from-green-500 to-emerald-500",
                  "from-purple-500 to-pink-500",
                  "from-yellow-500 to-orange-500",
                  "from-red-500 to-rose-500",
                ]
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-4 h-4 bg-gradient-to-br ${colors[index % colors.length]} rounded-full`}
                        ></div>
                        <span className="font-medium text-gray-900 text-sm">{category.category}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${category.revenue.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">{category.percentage}%</p>
                      </div>
                    </div>
                    <Progress value={Number.parseFloat(category.percentage)} className="h-2" />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-blue-600 text-sm font-medium">Average Students per Course</p>
                <p className="text-2xl font-bold text-blue-900">
                  {dashboardData.totalCourses > 0
                    ? Math.round(dashboardData.totalStudents / dashboardData.totalCourses)
                    : 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-green-600 text-sm font-medium">Average Revenue per Student</p>
                <p className="text-2xl font-bold text-green-900">
                  $
                  {dashboardData.totalStudents > 0
                    ? Math.round(dashboardData.totalProfit / dashboardData.totalStudents)
                    : 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-purple-600 text-sm font-medium">Top Performing Course</p>
                <p className="text-lg font-bold text-purple-900">
                  {dashboardData.coursePerformance[0]?.title?.substring(0, 20) || "No courses"}
                  {dashboardData.coursePerformance[0]?.title?.length > 20 ? "..." : ""}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Students List */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">Recent Enrollments</CardTitle>
            </div>
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
              <Activity className="w-3 h-3 mr-1" />
              {dashboardData.studentList.length} Total
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {dashboardData.studentList.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50 hover:bg-gray-50/80 transition-colors">
                    <TableHead className="font-semibold text-gray-700 py-4">Student</TableHead>
                    <TableHead className="font-semibold text-gray-700">Course</TableHead>
                    <TableHead className="font-semibold text-gray-700">Category</TableHead>
                    <TableHead className="font-semibold text-gray-700">Contact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dashboardData.studentList.slice(0, 10).map((student, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-indigo-50/50 transition-all duration-200 animate-scale-in border-b border-gray-100"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{student.studentName}</p>
                            <p className="text-sm text-gray-500">Student</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-gray-900">{student.courseTitle}</p>
                          <p className="text-sm text-gray-500">Enrolled Course</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="bg-gray-50">
                          {student.courseCategory?.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase()) ||
                            "General"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Mail className="w-4 h-4" />
                          <span className="text-sm">{student.studentEmail}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 px-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Students Yet</h3>
              <p className="text-gray-600">Students will appear here once they enroll in your courses.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Growth Tips */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-amber-900 mb-2">Tips to Grow Your Teaching Business</h3>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• Create engaging course previews to attract more students</li>
                <li>• Respond to student questions promptly to improve ratings</li>
                <li>• Add new lectures regularly to keep content fresh</li>
                <li>• Consider creating courses in high-demand categories</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default InstructorDashboard
