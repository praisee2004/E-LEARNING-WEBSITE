"use client"

import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum"
import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing"
import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config"
import { AuthContext } from "@/context/auth-context"
import { InstructorContext } from "@/context/instructor-context"
import { addNewCourseService, fetchInstructorCourseDetailsService, updateCourseByIdService } from "@/services"
import { ArrowLeft, BookOpen, Settings, CheckCircle, AlertCircle, Sparkles, Save, Eye, PlayCircle } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function AddNewCoursePage() {
  const [activeTab, setActiveTab] = useState("course-landing-page")
  const [isLoading, setIsLoading] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  const {
    courseLandingFormData,
    courseCurriculumFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext)

  const { auth } = useContext(AuthContext)
  const navigate = useNavigate()
  const params = useParams()

  function isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0
    }
    return value === "" || value === null || value === undefined
  }

  function validateFormData() {
    const errors = {}

    // Validate landing page data
    for (const key in courseLandingFormData) {
      if (isEmpty(courseLandingFormData[key])) {
        errors[key] = `${key} is required`
      }
    }

    // Validate curriculum data
    let hasFreePreview = false
    const curriculumErrors = []

    for (let i = 0; i < courseCurriculumFormData.length; i++) {
      const item = courseCurriculumFormData[i]
      const itemErrors = {}

      if (isEmpty(item.title)) itemErrors.title = "Title is required"
      if (isEmpty(item.videoUrl)) itemErrors.videoUrl = "Video is required"
      if (isEmpty(item.public_id)) itemErrors.public_id = "Video upload incomplete"

      if (Object.keys(itemErrors).length > 0) {
        curriculumErrors[i] = itemErrors
      }

      if (item.freePreview) {
        hasFreePreview = true
      }
    }

    if (!hasFreePreview && courseCurriculumFormData.length > 0) {
      errors.freePreview = "At least one lecture must be marked as free preview"
    }

    if (curriculumErrors.length > 0) {
      errors.curriculum = curriculumErrors
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleCreateCourse() {
    if (!validateFormData()) return

    setIsLoading(true)

    const courseFinalFormData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculum: courseCurriculumFormData,
      isPublised: true,
    }

    try {
      const response =
        currentEditedCourseId !== null
          ? await updateCourseByIdService(currentEditedCourseId, courseFinalFormData)
          : await addNewCourseService(courseFinalFormData)

      if (response?.success) {
        setCourseLandingFormData(courseLandingInitialFormData)
        setCourseCurriculumFormData(courseCurriculumInitialFormData)
        navigate(-1)
        setCurrentEditedCourseId(null)
      }
    } catch (error) {
      console.error("Error creating/updating course:", error)
    } finally {
      setIsLoading(false)
    }
  }

  async function fetchCurrentCourseDetails() {
    const response = await fetchInstructorCourseDetailsService(currentEditedCourseId)

    if (response?.success) {
      const setCourseFormData = Object.keys(courseLandingInitialFormData).reduce((acc, key) => {
        acc[key] = response?.data[key] || courseLandingInitialFormData[key]
        return acc
      }, {})

      setCourseLandingFormData(setCourseFormData)
      setCourseCurriculumFormData(response?.data?.curriculum)
    }
  }

  useEffect(() => {
    if (currentEditedCourseId !== null) fetchCurrentCourseDetails()
  }, [currentEditedCourseId])

  useEffect(() => {
    if (params?.courseId) setCurrentEditedCourseId(params?.courseId)
  }, [params?.courseId])

  const tabs = [
    {
      value: "course-landing-page",
      label: "Course Details",
      icon: BookOpen,
      component: <CourseLanding />,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      value: "curriculum",
      label: "Curriculum",
      icon: PlayCircle,
      component: <CourseCurriculum />,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
    {
      value: "settings",
      label: "Settings",
      icon: Settings,
      component: <CourseSettings />,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
  ]

  const getCompletionStatus = () => {
    const landingComplete = Object.values(courseLandingFormData).every((value) => !isEmpty(value))
    const curriculumComplete =
      courseCurriculumFormData.length > 0 &&
      courseCurriculumFormData.every((item) => !isEmpty(item.title) && !isEmpty(item.videoUrl))
    const hasFreePreview = courseCurriculumFormData.some((item) => item.freePreview)

    return {
      landing: landingComplete,
      curriculum: curriculumComplete && hasFreePreview,
      settings: !isEmpty(courseLandingFormData.image),
    }
  }

  const completionStatus = getCompletionStatus()
  const overallComplete = Object.values(completionStatus).every(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="decorative-blob"></div>
        <div className="decorative-blob"></div>
        <div className="decorative-blob"></div>
      </div>

      <div className="relative z-10 container mx-auto p-6 max-w-7xl">
        {/* Header Section */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate(-1)} className="hover:bg-purple-50 transition-colors p-2">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">
                  {currentEditedCourseId ? "Edit Course" : "Create New Course"}
                </h1>
                <p className="text-gray-600 mt-2">Build an engaging course that students will love</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Button variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button
                disabled={!overallComplete || isLoading}
                className="btn-gradient text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                onClick={handleCreateCourse}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    {currentEditedCourseId ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {currentEditedCourseId ? "Update Course" : "Publish Course"}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Course Creation Progress</h3>
              {/* <Badge className={`${overallComplete ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                {overallComplete ? "Ready to Publish" : "In Progress"}
              </Badge> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tabs.map((tab, index) => {
                const isComplete =
                  completionStatus[
                    tab.value
                      .replace("course-landing-page", "landing")
                      .replace("curriculum", "curriculum")
                      .replace("settings", "settings")
                  ]
                return (
                  <div
                    key={tab.value}
                    className={`flex items-center p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                      activeTab === tab.value
                        ? "border-purple-300 bg-purple-50"
                        : isComplete
                          ? "border-green-200 bg-green-50"
                          : "border-gray-200 bg-gray-50"
                    }`}
                    onClick={() => setActiveTab(tab.value)}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                        isComplete ? "bg-green-500" : activeTab === tab.value ? "bg-purple-500" : "bg-gray-400"
                      }`}
                    >
                      {isComplete ? (
                        <CheckCircle className="w-5 h-5 text-white" />
                      ) : (
                        <tab.icon className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{tab.label}</div>
                      <div
                        className={`text-sm ${
                          isComplete ? "text-green-600" : activeTab === tab.value ? "text-purple-600" : "text-gray-500"
                        }`}
                      >
                        {isComplete ? "Complete" : activeTab === tab.value ? "Active" : "Pending"}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <Card className="bg-white/50 backdrop-blur-sm border-0 shadow-2xl animate-scale-in">
          <CardContent className="p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              {/* Custom Tab List */}
              <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-lg rounded-2xl p-2">
                {tabs.map((tab, index) => {
                  const isComplete =
                    completionStatus[
                      tab.value
                        .replace("course-landing-page", "landing")
                        .replace("curriculum", "curriculum")
                        .replace("settings", "settings")
                    ]
                  return (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className={`flex items-center space-x-2 py-3 px-6 rounded-xl transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg ${
                        isComplete && activeTab !== tab.value ? "bg-green-50 text-green-700" : ""
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {isComplete && activeTab !== tab.value ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <tab.icon className="w-4 h-4" />
                      )}
                      <span className="font-medium hidden sm:inline">{tab.label}</span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>

              {/* Tab Content */}
              {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value} className="animate-slide-up">
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg p-6">
                    {tab.component}
                  </div>
                </TabsContent>
              ))}
            </Tabs>

            {/* Validation Errors */}
            {Object.keys(validationErrors).length > 0 && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl animate-slide-up">
                <div className="flex items-center mb-2">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                  <h4 className="text-red-800 font-medium">Please fix the following issues:</h4>
                </div>
                <ul className="text-red-700 text-sm space-y-1 ml-7">
                  {Object.entries(validationErrors).map(([key, value]) => (
                    <li key={key}>• {typeof value === "string" ? value : `Issues in ${key}`}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bottom Action Bar */}
        <div className="mt-8 flex items-center justify-between bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg animate-slide-up">
          <div className="flex items-center space-x-4">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <span className="text-gray-700">
              {overallComplete
                ? "Your course is ready to be published!"
                : "Complete all sections to publish your course"}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={() => navigate(-1)} className="border-gray-300 hover:bg-gray-50">
              Cancel
            </Button>
            <Button
              disabled={!overallComplete || isLoading}
              className="btn-gradient text-white px-8 py-3 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              onClick={handleCreateCourse}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  {currentEditedCourseId ? "Update Course" : "Publish Course"}
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddNewCoursePage
