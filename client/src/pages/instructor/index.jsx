"use client"

import InstructorCourses from "@/components/instructor-view/courses"
import InstructorDashboard from "@/components/instructor-view/dashboard"
import AboutInstructor from "@/components/instructor-view/AboutInstructor"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { AuthContext } from "@/context/auth-context"
import { InstructorContext } from "@/context/instructor-context"
import { fetchInstructorCourseListService } from "@/services"
import { BarChart, Book, LogOut, GraduationCap, Menu, X, Settings, Users, Award } from "lucide-react"
import { useContext, useEffect, useState } from "react"

function InstructorDashboardpage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const { resetCredentials, auth } = useContext(AuthContext)
  const { instructorCoursesList, setInstructorCoursesList } = useContext(InstructorContext)

  async function fetchAllCourses() {
    const response = await fetchInstructorCourseListService()
    if (response?.success) setInstructorCoursesList(response?.data)
  }

  useEffect(() => {
    fetchAllCourses()
  }, [])

  const menuItems = [
    {
      icon: BarChart,
      label: "Dashboard",
      value: "dashboard",
      component: <InstructorDashboard listOfCourses={instructorCoursesList} />,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: Users,
      label: "About Instructor",
      value: "about-instructor",
      component: <AboutInstructor instructorId={auth?.user?._id} courses={instructorCoursesList || []} />,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Book,
      label: "Courses",
      value: "courses",
      component: <InstructorCourses listOfCourses={instructorCoursesList} />,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    }
  ]

  function handleLogout() {
    resetCredentials()
    sessionStorage.clear()
  }

  const getActiveMenuItem = () => menuItems.find((item) => item.value === activeTab)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-xl animate-float"></div>
        <div
          className="absolute top-60 right-20 w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full opacity-20 blur-xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-40 left-1/3 w-20 h-20 bg-gradient-to-br from-green-400 to-teal-400 rounded-full opacity-20 blur-xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="flex h-screen relative">
        {/* Sidebar */}
        <aside
          className={`${
            isSidebarOpen ? "w-72" : "w-20"
          } transition-all duration-300 ease-in-out bg-white/80 backdrop-blur-md border-r border-gray-200/50 shadow-xl relative z-10`}
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-3 ${!isSidebarOpen && "justify-center"}`}>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                {isSidebarOpen && (
                  <div className="animate-slide-up">
                    <h2 className="text-xl font-bold text-gradient">Instructor Hub</h2>
                    <p className="text-sm text-gray-500">Manage your courses</p>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="hover:bg-purple-50 transition-colors"
              >
                {isSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {menuItems.map((menuItem, index) => (
              <Button
                key={menuItem.value}
                className={`w-full transition-all duration-200 animate-scale-in ${
                  isSidebarOpen ? "justify-start h-12" : "justify-center h-12 w-12 mx-auto"
                } ${
                  activeTab === menuItem.value
                    ? `bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl`
                    : "hover:bg-gray-50 text-gray-700 hover:text-purple-600"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                variant="ghost"
                onClick={() => setActiveTab(menuItem.value)}
              >
                <menuItem.icon className={`h-5 w-5 ${!isSidebarOpen ? "" : "mr-3"}`} />
                {isSidebarOpen && <span className="font-medium">{menuItem.label}</span>}
              </Button>
            ))}

            {/* Logout Button */}
            <div className="pt-4 border-t border-gray-200/50 mt-4">
              <Button
                className={`w-full transition-all duration-200 ${
                  isSidebarOpen ? "justify-start h-12" : "justify-center h-12 w-12 mx-auto"
                } text-red-600 hover:bg-red-50 hover:text-red-700`}
                variant="ghost"
                onClick={handleLogout}
              >
                <LogOut className={`h-5 w-5 ${!isSidebarOpen ? "" : "mr-3"}`} />
                {isSidebarOpen && <span className="font-medium">Logout</span>}
              </Button>
            </div>
          </nav>

          {/* Sidebar Footer Stats */}
          {isSidebarOpen && (
            <div className="absolute bottom-6 left-4 right-4 animate-slide-up">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Total Courses</span>
                  <Award className="h-4 w-4" />
                </div>
                <div className="text-2xl font-bold">{instructorCoursesList?.length || 0}</div>
                <div className="text-xs opacity-80">Keep creating amazing content!</div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Top Header */}
          <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 px-8 py-6 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div className="animate-slide-up">
                <h1 className="text-3xl font-bold text-gray-900">{getActiveMenuItem()?.label || "Dashboard"}</h1>
                <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your courses.</p>
              </div>

              {/* Quick Stats */}
              <div className="hidden lg:flex items-center space-x-6 animate-scale-in">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{instructorCoursesList?.length || 0}</div>
                  <div className="text-xs text-gray-500">Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {instructorCoursesList?.reduce((acc, course) => acc + (course.students?.length || 0), 0) || 0}
                  </div>
                  <div className="text-xs text-gray-500">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    $
                    {instructorCoursesList?.reduce(
                      (acc, course) => acc + (course.students?.length || 0) * (course.pricing || 0),
                      0,
                    ) || 0}
                  </div>
                  <div className="text-xs text-gray-500">Revenue</div>
                </div>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <div className="p-8">
            <div className="max-w-7xl mx-auto">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                {menuItems.map((menuItem) => (
                  <TabsContent key={menuItem.value} value={menuItem.value} className="animate-slide-up">
                    <div className="bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg p-6">
                      {menuItem.component}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default InstructorDashboardpage
