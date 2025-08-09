"use client"

import { courseCategories } from "@/config"
import banner from "../../../../public/banner-img.png"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { div } from "@/components/ui/div"
import { useContext, useEffect } from "react"
import { StudentContext } from "@/context/student-context"
import { checkCoursePurchaseInfoService, fetchStudentViewCourseListService } from "@/services"
import { AuthContext } from "@/context/auth-context"
import { useNavigate, Link } from "react-router-dom"
import {
  BookOpen,
  Users,
  Star,
  Award,
  PlayCircle,
  ArrowRight,
  Brain,
  Cpu,
  Database,
  Code,
  Smartphone,
  Cloud,
  Lock,
  GamepadIcon,
  Zap,
  Globe,
  Layers,
  Hexagon,
  Triangle,
  Circle,
  ChevronRight,
} from "lucide-react"

function StudentHomePage() {
  const { studentViewCoursesList, setStudentViewCoursesList } = useContext(StudentContext)
  const { auth } = useContext(AuthContext)
  const navigate = useNavigate()

  function handleNavigateToCoursesPage(getCurrentId) {
    console.log(getCurrentId)
    sessionStorage.removeItem("filters")
    const currentFilter = {
      category: [getCurrentId],
    }

    sessionStorage.setItem("filters", JSON.stringify(currentFilter))
    navigate("/courses")
  }

  async function fetchAllStudentViewCourses() {
    const response = await fetchStudentViewCourseListService()
    if (response?.success) setStudentViewCoursesList(response?.data)
  }

  async function handleCourseNavigate(getCurrentCourseId) {
    const response = await checkCoursePurchaseInfoService(getCurrentCourseId, auth?.user?._id)

    if (response?.success) {
      if (response?.data) {
        navigate(`/course-progress/${getCurrentCourseId}`)
      } else {
        navigate(`/course/details/${getCurrentCourseId}`)
      }
    }
  }

  useEffect(() => {
    fetchAllStudentViewCourses()
  }, [])

  const stats = [
    {
      icon: BookOpen,
      label: "Active Courses",
      value: "1,247",
      color: "text-slate-400",
      bg: "from-slate-50 to-slate-100",
      accent: "border-slate-200",
    },
    {
      icon: Users,
      label: "Global Learners",
      value: "52.3K",
      color: "text-slate-400",
      bg: "from-slate-50 to-slate-100",
      accent: "border-slate-200",
    },
    {
      icon: Award,
      label: "Certifications",
      value: "28.1K",
      color: "text-slate-400",
      bg: "from-slate-50 to-slate-100",
      accent: "border-slate-200",
    },
    {
      icon: Star,
      label: "Satisfaction",
      value: "4.8",
      color: "text-slate-400",
      bg: "from-slate-50 to-slate-100",
      accent: "border-slate-200",
    },
  ]

  const features = [
    {
      icon: Layers,
      title: "Adaptive Learning Paths",
      description: "Intelligent curriculum that evolves with your progress and learning preferences",
      gradient: "from-slate-100 to-slate-200",
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
    },
    {
      icon: Brain,
      title: "Cognitive Analytics",
      description: "Advanced insights into your learning patterns and knowledge retention metrics",
      gradient: "from-slate-100 to-slate-200",
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
    },
    {
      icon: Globe,
      title: "Global Certification",
      description: "Industry-recognized credentials accepted by leading organizations worldwide",
      gradient: "from-slate-100 to-slate-200",
      iconBg: "bg-slate-100",
      iconColor: "text-slate-600",
    },
  ]

  const categoryIcons = {
    "web-development": Code,
    "backend-development": Database,
    "data-science": Brain,
    "machine-learning": Cpu,
    "artificial-intelligence": Hexagon,
    "cloud-computing": Cloud,
    "cyber-security": Lock,
    "mobile-development": Smartphone,
    "game-development": GamepadIcon,
    "software-engineering": Triangle,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Geometric Grid */}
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

        {/* Floating Geometric Shapes */}
        <div className="absolute top-32 left-20 w-24 h-24 border border-slate-200/50 rotate-45 animate-pulse opacity-30"></div>
        <div className="absolute top-60 right-32 w-32 h-32 border border-slate-200/50 rounded-full animate-pulse opacity-20"></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 border border-slate-200/50 rotate-12 animate-pulse opacity-25"></div>

        {/* Subtle Gradient Orbs */}
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-gradient-radial from-slate-200/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-gradient-radial from-slate-300/15 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 space-y-10 animate-slide-up">
              <div className="space-y-8">
                <div className="bg-slate-100 text-slate-600 border border-slate-200 px-4 py-2 text-sm font-medium">
                  <Circle className="w-3 h-3 mr-2 fill-current" />
                  Next Generation Learning Platform
                </div>

                <h1 className="text-6xl lg:text-7xl font-light leading-tight tracking-tight">
                  <span className="text-slate-900 block">Future of</span>
                  <span className="text-slate-600 block">Education</span>
                  <span className="text-slate-400 block font-extralight">Redefined</span>
                </h1>

                <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-light">
                  Experience seamless learning through our advanced platform designed for the modern professional.
                  Elevate your skills with precision-crafted curricula.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 text-base font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                  onClick={() => navigate("/courses")}
                >
                  Explore Courses
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                  <Link to="/student/about-instructor/all" className="mb-4 w-fit inline-block bg-blue-500 text-white px-4 py-2 rounded-lg">
                  About Instructors
                </Link>
                
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="text-center animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div
                      className={`w-12 h-12 mx-auto mb-4 bg-gradient-to-br ${stat.bg} rounded-lg border ${stat.accent} flex items-center justify-center shadow-sm`}
                    >
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-semibold text-slate-900">{stat.value}</div>
                    <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 relative animate-float">
              <div className="relative">
                {/* Subtle Frame */}
                <div className="absolute -inset-6 bg-gradient-to-r from-slate-100 to-slate-200 rounded-2xl opacity-50 blur-xl"></div>

                <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 p-4 shadow-2xl">
                  <img
                    src={banner || "/placeholder.svg"}
                    alt="Learning Platform Interface"
                    className="w-full h-auto rounded-xl"
                  />
                  {/* Subtle Overlay */}
                  <div className="absolute inset-4 bg-gradient-to-t from-white/10 to-transparent rounded-xl pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-slide-up">
            <h2 className="text-4xl font-light text-slate-900 mb-6 tracking-tight">
              Advanced Learning <span className="text-slate-600 font-extralight">Capabilities</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light">
              Sophisticated tools and methodologies designed to optimize your educational journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white/60 backdrop-blur-sm border border-slate-200/50 hover:border-slate-300/50 transition-all duration-500 group animate-scale-in shadow-lg hover:shadow-xl"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-6 ${feature.iconBg} rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed font-light">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-24 px-4 lg:px-8 relative bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-slide-up">
            <h2 className="text-4xl font-light text-slate-900 mb-6 tracking-tight">
              Specialized <span className="text-slate-600 font-extralight">Domains</span>
            </h2>
            <p className="text-xl text-slate-600 font-light">Curated learning paths across technology disciplines</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {courseCategories.map((categoryItem, index) => {
              const IconComponent = categoryIcons[categoryItem.id] || Code
              return (
                <Button
                  key={categoryItem.id}
                  variant="outline"
                  className="h-24 flex-col space-y-3 bg-white/50 backdrop-blur-sm border border-slate-200 hover:border-slate-300 hover:bg-white/70 text-slate-700 transition-all duration-300 group animate-scale-in rounded-xl"
                  style={{ animationDelay: `${index * 0.05}s` }}
                  onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
                >
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-5 h-5 text-slate-600" />
                  </div>
                  <span className="text-xs font-medium text-center leading-tight">
                    {categoryItem.label.replace("-", " ")}
                  </span>
                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 px-4 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-slide-up">
            <h2 className="text-4xl font-light text-slate-900 mb-6 tracking-tight">
              Featured <span className="text-slate-600 font-extralight">Programs</span>
            </h2>
            <p className="text-xl text-slate-600 font-light">Carefully selected courses from industry experts</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
              studentViewCoursesList.slice(0, 8).map((courseItem, index) => (
                <Card
                  key={courseItem._id}
                  className="bg-white/60 backdrop-blur-sm border border-slate-200/50 hover:border-slate-300/50 text-slate-900 overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.02] animate-scale-in shadow-lg hover:shadow-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => handleCourseNavigate(courseItem?._id)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={courseItem?.image || "/placeholder.svg"}
                      alt={courseItem?.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-white/90 text-slate-700 border-0 font-medium">
                        <Star className="w-3 h-3 mr-1 fill-current text-amber-400" />
                        4.8
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-slate-700 transition-colors">
                      {courseItem?.title}
                    </h3>
                    <p className="text-slate-500 text-sm mb-4">by {courseItem?.instructorName}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-slate-900">${courseItem?.pricing}</span>
                      <Button size="sm" className="bg-slate-900 hover:bg-slate-800 text-white">
                        <Zap className="w-4 h-4 mr-1" />
                        Enroll
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-slate-400" />
                </div>
                <h3 className="text-2xl font-light text-slate-600 mb-2">No Courses Available</h3>
                <p className="text-slate-500">New programs will be available soon</p>
              </div>
            )}
          </div>

          {studentViewCoursesList && studentViewCoursesList.length > 8 && (
            <div className="text-center mt-16">
              <Button
                size="lg"
                className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/courses")}
              >
                View All Programs
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 lg:px-8 relative bg-slate-900">
        <div className="max-w-4xl mx-auto text-center relative animate-slide-up">
          <div className="relative">
            <h2 className="text-5xl lg:text-6xl font-light text-white mb-8 tracking-tight">
              Begin Your <span className="text-slate-300 font-extralight">Journey</span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 font-light max-w-2xl mx-auto">
              Join a community of forward-thinking professionals advancing their expertise through innovative learning
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 text-lg font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => navigate("/courses")}
              >
                <BookOpen className="mr-2 w-5 h-5" />
                Explore Courses
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-4 text-lg font-medium rounded-lg transition-all duration-300"
                onClick={() => navigate("/auth")}
              >
                <Globe className="mr-2 w-5 h-5" />
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Status Indicator */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg p-3 shadow-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-slate-600 text-sm font-medium">Platform Online</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentHomePage
