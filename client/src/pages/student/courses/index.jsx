"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
// import { div } from "@/components/ui/div"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { filterOptions, sortOptions } from "@/config"
import { AuthContext } from "@/context/auth-context"
import { StudentContext } from "@/context/student-context"
import { checkCoursePurchaseInfoService, fetchStudentViewCourseListService } from "@/services"
import {
  ArrowUpDownIcon,
  BookOpen,
  Star,
  Filter,
  Search,
  Grid3X3,
  List,
  ChevronDown,
  Layers,
  Award,
  Play,
} from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"

function createSearchParamsHelper(filterParams) {
  const queryParams = []

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",")
      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`)
    }
  }

  return queryParams.join("&")
}

function StudentViewCoursesPage() {
  const [sort, setSort] = useState("price-lowtohigh")
  const [filters, setFilters] = useState({})
  const [viewMode, setViewMode] = useState("list") // list or grid
  const [searchParams, setSearchParams] = useSearchParams()
  const { studentViewCoursesList, setStudentViewCoursesList, loadingState, setLoadingState } =
    useContext(StudentContext)
  const navigate = useNavigate()
  const { auth } = useContext(AuthContext)

  function handleFilterOnChange(getSectionId, getCurrentOption) {
    let cpyFilters = { ...filters }
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId)

    if (indexOfCurrentSection === -1) {
      cpyFilters = {
        ...cpyFilters,
        [getSectionId]: [getCurrentOption.id],
      }
    } else {
      const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(getCurrentOption.id)

      if (indexOfCurrentOption === -1) cpyFilters[getSectionId].push(getCurrentOption.id)
      else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1)
    }

    setFilters(cpyFilters)
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters))
  }

  async function fetchAllStudentViewCourses(filters, sort) {
    const query = new URLSearchParams({
      ...filters,
      sortBy: sort,
    })
    const response = await fetchStudentViewCourseListService(query)
    if (response?.success) {
      setStudentViewCoursesList(response?.data)
      setLoadingState(false)
    }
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
    const buildQueryStringForFilters = createSearchParamsHelper(filters)
    setSearchParams(new URLSearchParams(buildQueryStringForFilters))
  }, [filters])

  useEffect(() => {
    setSort("price-lowtohigh")
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {})
  }, [])

  useEffect(() => {
    if (filters !== null && sort !== null) fetchAllStudentViewCourses(filters, sort)
  }, [filters, sort])

  useEffect(() => {
    return () => {
      sessionStorage.removeItem("filters")
    }
  }, [])

  const getActiveFilterCount = () => {
    return Object.values(filters).reduce((count, filterArray) => count + (filterArray?.length || 0), 0)
  }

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
              <BookOpen className="w-5 h-5 text-slate-600" />
            </div>
            <h1 className="text-4xl font-light text-slate-900 tracking-tight">Course Catalog</h1>
          </div>
          <p className="text-xl text-slate-600 font-light">
            Discover and explore our comprehensive collection of professional courses
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-80 space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border border-slate-200/50 shadow-lg">
              <div className="p-6 border-b border-slate-200/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Filter className="w-5 h-5 text-slate-600" />
                    <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
                  </div>
                  {getActiveFilterCount() > 0 && (
                    <div className="bg-slate-100 text-slate-600 border border-slate-200">
                      {getActiveFilterCount()} active
                    </div>
                  )}
                </div>
              </div>

              <div className="divide-y divide-slate-200/50">
                {Object.keys(filterOptions).map((keyItem, index) => (
                  <div key={keyItem} className="p-6 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h4 className="font-semibold text-slate-900 mb-4 flex items-center space-x-2">
                      <Layers className="w-4 h-4 text-slate-500" />
                      <span>{keyItem.charAt(0).toUpperCase() + keyItem.slice(1).replace(/([A-Z])/g, " $1")}</span>
                    </h4>
                    <div className="space-y-3">
                      {filterOptions[keyItem].map((option) => (
                        <Label
                          key={option.id}
                          className="flex items-center space-x-3 cursor-pointer group hover:bg-slate-50 p-2 rounded-lg transition-colors"
                        >
                          <Checkbox
                            checked={
                              filters &&
                              Object.keys(filters).length > 0 &&
                              filters[keyItem] &&
                              filters[keyItem].indexOf(option.id) > -1
                            }
                            onCheckedChange={() => handleFilterOnChange(keyItem, option)}
                            className="border-slate-300 data-[state=checked]:bg-slate-900 data-[state=checked]:border-slate-900"
                          />
                          <span className="text-slate-700 group-hover:text-slate-900 transition-colors">
                            {option.label}
                          </span>
                        </Label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-slide-up">
              <div className="flex items-center space-x-4">
                <span className="text-slate-600 font-medium">{studentViewCoursesList.length} courses found</span>
                {getActiveFilterCount() > 0 && (
                  <div className="bg-slate-100 text-slate-600 border border-slate-200">
                    {getActiveFilterCount()} filters applied
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-4">
                {/* View Mode Toggle */}
                <div className="flex items-center bg-slate-100 rounded-lg p-1">
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={`${
                      viewMode === "list" ? "bg-white shadow-sm text-slate-900" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={`${
                      viewMode === "grid" ? "bg-white shadow-sm text-slate-900" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Sort Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-white/60 backdrop-blur-sm border border-slate-200 hover:border-slate-300 text-slate-700"
                    >
                      <ArrowUpDownIcon className="h-4 w-4 mr-2" />
                      Sort By
                      <ChevronDown className="h-4 w-4 ml-2" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-md border-slate-200">
                    <DropdownMenuRadioGroup value={sort} onValueChange={(value) => setSort(value)}>
                      {sortOptions.map((sortItem) => (
                        <DropdownMenuRadioItem
                          value={sortItem.id}
                          key={sortItem.id}
                          className="hover:bg-slate-50 focus:bg-slate-50"
                        >
                          {sortItem.label}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Course List/Grid */}
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-6"}>
              {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
                studentViewCoursesList.map((courseItem, index) => (
                  <Card
                    key={courseItem?._id}
                    onClick={() => handleCourseNavigate(courseItem?._id)}
                    className="bg-white/60 backdrop-blur-sm border border-slate-200/50 hover:border-slate-300/50 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CardContent className={viewMode === "grid" ? "p-0" : "flex gap-6 p-6"}>
                      {viewMode === "grid" ? (
                        // Grid View
                        <>
                          <div className="relative overflow-hidden rounded-t-xl">
                            <img
                              src={courseItem?.image || "/placeholder.svg"}
                              alt={courseItem?.title}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            <div className="absolute top-4 right-4">
                              <div className="bg-white/90 text-slate-700 border-0">
                                <Star className="w-3 h-3 mr-1 fill-current text-amber-400" />
                                4.8
                              </div>
                            </div>
                          </div>
                          <div className="p-6">
                            <CardTitle className="text-lg mb-3 line-clamp-2 group-hover:text-slate-700 transition-colors">
                              {courseItem?.title}
                            </CardTitle>
                            <p className="text-sm text-slate-500 mb-3">
                              by <span className="font-medium">{courseItem?.instructorName}</span>
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                              <div className="flex items-center space-x-1">
                                <Play className="w-4 h-4" />
                                <span>{courseItem?.curriculum?.length || 0} lectures</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Award className="w-4 h-4" />
                                <span className="capitalize">{courseItem?.level}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-semibold text-slate-900">${courseItem?.pricing}</span>
                              <Button size="sm" className="bg-slate-900 hover:bg-slate-800 text-white">
                                View Course
                              </Button>
                            </div>
                          </div>
                        </>
                      ) : (
                        // List View
                        <>
                          <div className="w-48 h-32 flex-shrink-0 rounded-xl overflow-hidden">
                            <img
                              src={courseItem?.image || "/placeholder.svg"}
                              alt={courseItem?.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 space-y-3">
                            <div>
                              <CardTitle className="text-xl mb-2 group-hover:text-slate-700 transition-colors">
                                {courseItem?.title}
                              </CardTitle>
                              <p className="text-sm text-slate-500">
                                Created by{" "}
                                <span className="font-medium text-slate-700">{courseItem?.instructorName}</span>
                              </p>
                            </div>

                            <div className="flex items-center space-x-6 text-sm text-slate-500">
                              <div className="flex items-center space-x-1">
                                <Play className="w-4 h-4" />
                                <span>
                                  {courseItem?.curriculum?.length || 0}{" "}
                                  {courseItem?.curriculum?.length === 1 ? "Lecture" : "Lectures"}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Award className="w-4 h-4" />
                                <span className="capitalize">{courseItem?.level} Level</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 fill-current text-amber-400" />
                                <span>4.8</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <span className="text-2xl font-semibold text-slate-900">${courseItem?.pricing}</span>
                              <Button className="bg-slate-900 hover:bg-slate-800 text-white">View Course</Button>
                            </div>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                ))
              ) : loadingState ? (
                <div className="space-y-6">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="bg-white/60 backdrop-blur-sm border border-slate-200/50">
                      <CardContent className="flex gap-6 p-6">
                        <Skeleton className="w-48 h-32 rounded-xl" />
                        <div className="flex-1 space-y-3">
                          <Skeleton className="h-6 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                          <Skeleton className="h-4 w-2/3" />
                          <div className="flex justify-between items-center">
                            <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-10 w-24" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 rounded-2xl flex items-center justify-center">
                    <Search className="w-12 h-12 text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-light text-slate-600 mb-4">No Courses Found</h3>
                  <p className="text-slate-500 mb-8">
                    Try adjusting your filters or search criteria to find more courses
                  </p>
                  <Button
                    onClick={() => {
                      setFilters({})
                      sessionStorage.removeItem("filters")
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white"
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default StudentViewCoursesPage
