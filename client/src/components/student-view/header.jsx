"use client"

import { GraduationCap, MonitorPlayIcon as TvMinimalPlay, Menu, X, User, LogOut, BookOpen, CreditCard } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
// import { Badge } from "../ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { useContext, useState } from "react"
import { AuthContext } from "@/context/auth-context"

function StudentViewCommonHeader() {
  const navigate = useNavigate()
  const { resetCredentials, auth } = useContext(AuthContext)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function handleLogout() {
    resetCredentials()
    sessionStorage.clear()
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/home" className="flex items-center space-x-3 hover:opacity-80 transition-opacity group">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gradient hidden sm:block">LMS LEARN</span>
            <span className="font-bold text-sm text-gradient sm:hidden">LMS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Button
              variant="ghost"
              onClick={() => {
                location.pathname.includes("/courses") ? null : navigate("/courses")
              }}
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors relative group"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Explore Courses
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></div>
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate("/student-courses")}
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors relative group"
            >
              <TvMinimalPlay className="w-4 h-4 mr-2" />
              My Courses
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></div>
            </Button>
          </nav>

          {/* Desktop User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 hover:bg-purple-50 transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-sm font-medium text-gray-900">{auth?.user?.userName || "Student"}</p>
                    <p className="text-xs text-gray-500">Student Account</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 bg-white/95 backdrop-blur-md border-gray-200/50 shadow-xl"
              >
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-gray-900">{auth?.user?.userName || "Student"}</p>
                  <p className="text-xs text-gray-500">{auth?.user?.userEmail || "student@example.com"}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => navigate("/student-courses")}
                  className="cursor-pointer hover:bg-purple-50"
                >
                  <TvMinimalPlay className="w-4 h-4 mr-2" />
                  My Courses
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/courses")} className="cursor-pointer hover:bg-purple-50">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Browse Courses
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/student/payments-history")} className="cursor-pointer hover:bg-purple-50">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Payments History
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover:bg-purple-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200/50 animate-slide-up bg-white/95 backdrop-blur-md">
            <div className="flex flex-col space-y-4">
              {/* User Info */}
              <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl mx-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{auth?.user?.userName || "Student"}</p>
                    <p className="text-sm text-gray-500">{auth?.user?.userEmail || "student@example.com"}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <Button
                variant="ghost"
                onClick={() => {
                  navigate("/courses")
                  setIsMobileMenuOpen(false)
                }}
                className="justify-start text-gray-700 hover:text-purple-600 hover:bg-purple-50 mx-2"
              >
                <BookOpen className="w-5 h-5 mr-3" />
                Explore Courses
              </Button>

              <Button
                variant="ghost"
                onClick={() => {
                  navigate("/student/payments-history")
                  setIsMobileMenuOpen(false)
                }}
                className="justify-start text-gray-700 hover:text-purple-600 hover:bg-purple-50 mx-2"
              >
                <CreditCard className="w-5 h-5 mr-3" />
                Payments History
              </Button>

              <Button
                variant="ghost"
                onClick={() => {
                  navigate("/student-courses")
                  setIsMobileMenuOpen(false)
                }}
                className="justify-start text-gray-700 hover:text-purple-600 hover:bg-purple-50 mx-2"
              >
                <TvMinimalPlay className="w-5 h-5 mr-3" />
                My Courses
              </Button>

              <div className="border-t border-gray-200/50 pt-4 mx-2">
                <Button
                  onClick={() => {
                    handleLogout()
                    setIsMobileMenuOpen(false)
                  }}
                  variant="outline"
                  className="w-full justify-start border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Notification Bar (Optional) */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-2 text-sm">
        <div className="flex items-center justify-center space-x-2">
          <div className="bg-white/20 text-white border-white/30"></div>
          <span>🎉 Welcome back to your learning journey!</span>
        </div>
      </div>
    </header>
  )
}

export default StudentViewCommonHeader
