"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import VideoPlayer from "@/components/video-player"
import { AuthContext } from "@/context/auth-context"
import { StudentContext } from "@/context/student-context"
import { getCurrentCourseProgressService, markLectureAsViewedService, resetCourseProgressService } from "@/services"
import { Check, ChevronLeft, ChevronRight, Play, BookOpen, Clock, Award, Lock, Sparkles, Loader2, Mail, MessageCircle, Star, Trophy, Target } from "lucide-react"
import { useContext, useEffect, useState, useMemo } from "react"
import Confetti from "react-confetti"
import { useNavigate, useParams } from "react-router-dom"
import LectureNotes from "@/components/LectureNotes";
import { GoogleGenerativeAI } from "@google/generative-ai";

function StudentViewCourseProgressPage() {

  const navigate = useNavigate()
  const { auth } = useContext(AuthContext)
  const { studentCurrentCourseProgress, setStudentCurrentCourseProgress } = useContext(StudentContext)
  const [lockCourse, setLockCourse] = useState(false)
  const [currentLecture, setCurrentLecture] = useState(null)
  const [showCourseCompleteDialog, setShowCourseCompleteDialog] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isSideBarOpen, setIsSideBarOpen] = useState(true)
  const { id } = useParams()

  async function fetchCurrentCourseProgress() {
    const response = await getCurrentCourseProgressService(auth?.user?._id, id)
    if (response?.success) {
      if (!response?.data?.isPurchased) {
        setLockCourse(true)
      } else {
        setStudentCurrentCourseProgress({
          courseDetails: response?.data?.courseDetails,
          progress: response?.data?.progress,
        })

        if (response?.data?.completed) {
          setCurrentLecture(response?.data?.courseDetails?.curriculum[0])
          setShowCourseCompleteDialog(true)
          setShowConfetti(true)
          return
        }

        if (response?.data?.progress?.length === 0) {
          setCurrentLecture(response?.data?.courseDetails?.curriculum[0])
        } else {
          const lastIndexOfViewedAsTrue = response?.data?.progress.reduceRight((acc, obj, index) => {
            return acc === -1 && obj.viewed ? index : acc
          }, -1)

          setCurrentLecture(response?.data?.courseDetails?.curriculum[lastIndexOfViewedAsTrue + 1])
        }
      }
    }
  }

  async function updateCourseProgress() {
    if (currentLecture) {
      const response = await markLectureAsViewedService(
        auth?.user?._id,
        studentCurrentCourseProgress?.courseDetails?._id,
        currentLecture._id,
      )

      if (response?.success) {
        fetchCurrentCourseProgress()
      }
    }
  }

  async function handleRewatchCourse() {
    const response = await resetCourseProgressService(auth?.user?._id, studentCurrentCourseProgress?.courseDetails?._id)

    if (response?.success) {
      setCurrentLecture(null)
      setShowConfetti(false)
      setShowCourseCompleteDialog(false)
      fetchCurrentCourseProgress()
    }
  }

  const handleLectureClick = (lecture) => {
    setCurrentLecture(lecture)
  }

  const completedLectures = studentCurrentCourseProgress?.progress?.filter((item) => item.viewed).length || 0

  const totalLectures = studentCurrentCourseProgress?.courseDetails?.curriculum?.length || 0
  const progressPercentage = totalLectures > 0 ? (completedLectures / totalLectures) * 100 : 0

  useEffect(() => {
    fetchCurrentCourseProgress()
  }, [id])

  useEffect(() => {
    if (currentLecture?.progressValue === 1) updateCourseProgress()
  }, [currentLecture])

  useEffect(() => {
    if (showConfetti) setTimeout(() => setShowConfetti(false), 15000)
  }, [showConfetti])

  console.log(studentCurrentCourseProgress?.courseDetails);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(71, 85, 105, 0.1) 2px, transparent 0),
                           radial-gradient(circle at 75px 75px, rgba(71, 85, 105, 0.05) 1px, transparent 0)`,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      {showConfetti && <Confetti />}

      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-4 bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-lg relative z-10">
        <div className="flex items-center space-x-4">
          <Button
            onClick={() => navigate("/student-courses")}
            variant="ghost"
            size="sm"
            className="text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all duration-300 rounded-xl group"
          >
            <ChevronLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to My Courses
          </Button>
          <div className="hidden md:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-800 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text">
                {studentCurrentCourseProgress?.courseDetails?.title}
              </h1>
            </div>
            
            {/* Instructor Info with Enhanced Design */}
            {studentCurrentCourseProgress?.courseDetails?.instructorName && (
              <div className="flex items-center gap-4 ml-11">
                <div className="flex items-center gap-2 bg-slate-50/80 rounded-lg px-3 py-1.5">
                  <div className="w-6 h-6 bg-gradient-to-br from-slate-400 to-slate-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {studentCurrentCourseProgress?.courseDetails?.instructorName?.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {studentCurrentCourseProgress?.courseDetails?.instructorName}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${studentCurrentCourseProgress?.courseDetails?.instructorEmail || "help@yourlms.com" || "ravindra@yourlms.com"}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Contact Instructor by Email"
                    className="w-8 h-8 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  >
                    <Mail className="w-4 h-4 text-blue-600" />
                  </a>
                  <a
                    href={`https://wa.me/918008450096`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Contact Instructor on WhatsApp"
                    className="w-8 h-8 bg-green-50 hover:bg-green-100 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-green-600" />
                  </a>
                </div>
              </div>
            )}
            
            {/* Enhanced Progress Stats */}
            <div className="flex items-center space-x-6 text-sm text-slate-600 mt-3 ml-11">
              <div className="flex items-center bg-white/60 rounded-lg px-3 py-1.5 shadow-sm">
                <BookOpen className="h-4 w-4 mr-2 text-blue-500" />
                <span className="font-medium">{completedLectures}</span>
                <span className="mx-1 text-slate-400">/</span>
                <span>{totalLectures}</span>
                <span className="ml-1 text-slate-500">lectures</span>
              </div>
              <div className="flex items-center bg-white/60 rounded-lg px-3 py-1.5 shadow-sm">
                <Clock className="h-4 w-4 mr-2 text-indigo-500" />
                <span className="font-bold text-indigo-600">{Math.round(progressPercentage)}%</span>
                <span className="ml-1 text-slate-500">complete</span>
              </div>
            </div>
          </div>
        </div>
        <Button
          onClick={() => setIsSideBarOpen(!isSideBarOpen)}
          variant="ghost"
          size="sm"
          className="text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all duration-300 rounded-xl group"
        >
          {isSideBarOpen ? (
            <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          ) : (
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform duration-200" />
          )}
        </Button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <div className={`flex-1 ${isSideBarOpen ? "mr-[420px]" : ""} transition-all duration-500 ease-in-out`}>
          {/* Video Player with Enhanced Frame */}
          <div className="relative bg-black rounded-none overflow-hidden shadow-2xl">
            <VideoPlayer
              width="100%"
              height="500px"
              url={currentLecture?.videoUrl}
              onProgressUpdate={setCurrentLecture}
              progressData={currentLecture}
            />
            {/* Video Overlay Gradient */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 via-transparent to-black/5"></div>
          </div>

          {/* Enhanced Lecture Info */}
          <div className="p-8 bg-gradient-to-r from-white/80 via-white/90 to-white/80 backdrop-blur-sm relative">
            <div className="max-w-5xl">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Play className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h2 className="text-3xl font-bold text-slate-800 mb-3 leading-tight">
                    {currentLecture?.title}
                  </h2>
                  <div className="flex items-center space-x-6 text-sm text-slate-600">
                    <div className="flex items-center bg-slate-50/80 rounded-lg px-3 py-2 shadow-sm">
                      <Target className="h-4 w-4 mr-2 text-blue-500" />
                      <span className="font-medium">
                        Lecture{" "}
                        {studentCurrentCourseProgress?.courseDetails?.curriculum?.findIndex(
                          (item) => item._id === currentLecture?._id,
                        ) + 1 || 1}
                      </span>
                    </div>
                    <div className="flex items-center bg-slate-50/80 rounded-lg px-3 py-2 shadow-sm">
                      <div className="w-24 h-2 bg-slate-200 rounded-full mr-3">
                        <div
                          className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-500 ease-out shadow-sm"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-indigo-600">{Math.round(progressPercentage)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {currentLecture?.videoUrl && (
            <div className="mx-8 mb-8">
              <LectureNotes videoUrl={currentLecture?.videoUrl} />
            </div>
          )}
        </div>

        {/* Enhanced Sidebar */}
        <div
          className={`fixed top-[89px] right-0 bottom-0 w-[420px] bg-white/95 backdrop-blur-xl border-l border-slate-200/70 shadow-2xl transition-all duration-500 ease-in-out ${
            isSideBarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <Tabs defaultValue="content" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-2 p-1.5 m-6 bg-slate-100/90 rounded-xl shadow-sm">
              <TabsTrigger
                value="content"
                className="text-slate-600 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger
                value="overview"
                className="text-slate-600 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-lg transition-all duration-300 rounded-lg font-medium"
              >
                <Award className="w-4 h-4 mr-2" />
                Overview
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="flex-1 overflow-hidden">
              <ScrollArea className="h-full px-6">
                <div className="space-y-3 pb-6">
                  {studentCurrentCourseProgress?.courseDetails?.curriculum.map((item, index) => {
                    const isCompleted = studentCurrentCourseProgress?.progress?.find(
                      (progressItem) => progressItem.lectureId === item._id,
                    )?.viewed
                    const isCurrent = currentLecture?._id === item._id

                    return (
                      <div
                        key={item._id}
                        onClick={() => handleLectureClick(item)}
                        className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-300 group relative overflow-hidden ${
                          isCurrent
                            ? "bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200/60 shadow-lg scale-[1.02]"
                            : "hover:bg-slate-50/80 hover:shadow-md hover:scale-[1.01]"
                        }`}
                      >
                        {/* Status Indicator */}
                        <div
                          className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                            isCompleted
                              ? "bg-gradient-to-br from-green-100 to-emerald-100 text-green-600 shadow-green-100"
                              : isCurrent
                                ? "bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 shadow-blue-100"
                                : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-600"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-5 w-5 font-bold" />
                          ) : (
                            <span className="text-sm font-bold">{index + 1}</span>
                          )}
                        </div>
                        
                        {/* Lecture Info */}
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-base font-semibold truncate transition-colors duration-300 mb-1 ${
                              isCurrent ? "text-blue-900" : "text-slate-800"
                            }`}
                          >
                            {item?.title}
                          </p>
                          <p className="text-xs text-slate-500 font-medium">
                            Lecture {index + 1} • {isCompleted ? 'Completed' : 'Not Started'}
                          </p>
                        </div>
                        
                        {/* Current Indicator */}
                        {isCurrent && (
                          <div className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-xs font-bold text-blue-600">CURRENT</span>
                          </div>
                        )}
                        
                        {/* Completed Badge */}
                        {isCompleted && !isCurrent && (
                          <div className="flex-shrink-0">
                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                              <Star className="w-3 h-3 text-green-600" />
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="overview" className="flex-1 overflow-hidden">
              <ScrollArea className="h-full px-6">
                <div className="pb-6">
                  {/* Enhanced Progress Card */}
                  <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 mb-8 border border-blue-100/60 shadow-lg">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
                        <Trophy className="h-4 w-4 text-white" />
                      </div>
                      Course Progress
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">Completed Lectures</span>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-slate-800">{completedLectures}</span>
                          <span className="text-slate-500">/{totalLectures}</span>
                        </div>
                      </div>
                      <div className="w-full h-4 bg-slate-200/80 rounded-full overflow-hidden shadow-inner">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-700 ease-out shadow-sm"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                      <div className="text-center bg-white/60 rounded-xl py-3 px-4 shadow-sm">
                        <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                          {Math.round(progressPercentage)}%
                        </span>
                        <div className="text-sm text-slate-500 font-medium mt-1">Overall Progress</div>
                      </div>
                    </div>
                  </div>

                  {/* Course Description */}
                  <div className="bg-white/60 rounded-2xl p-6 shadow-lg border border-slate-100">
                    <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                      <BookOpen className="h-5 w-5 mr-3 text-slate-600" />
                      About This Course
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-base">
                      {studentCurrentCourseProgress?.courseDetails?.description || "This comprehensive course is designed to help you master the subject through engaging lectures and practical examples."}
                    </p>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Enhanced Access Denied Dialog */}
      <Dialog open={lockCourse}>
        <DialogContent className="sm:w-[480px] bg-white/95 backdrop-blur-xl border border-slate-200/60 shadow-2xl rounded-2xl">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-red-100 to-rose-100 rounded-full flex items-center justify-center mb-6 shadow-lg">
              <Lock className="h-8 w-8 text-red-600" />
            </div>
            <DialogTitle className="text-2xl font-bold text-slate-800 mb-2">Access Restricted</DialogTitle>
            <DialogDescription className="text-slate-600 text-lg leading-relaxed">
              You need to purchase this course to access the content. Please visit the course page to enroll and start your learning journey.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-8">
            <Button
              onClick={() => navigate("/courses")}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Target className="w-5 h-5 mr-2" />
              Browse Courses
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Course Complete Dialog */}
      <Dialog open={showCourseCompleteDialog}>
        <DialogContent className="sm:w-[550px] bg-white/95 backdrop-blur-xl border border-slate-200/60 shadow-2xl rounded-2xl">
          <DialogHeader className="text-center">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-6 shadow-xl">
              <Sparkles className="h-10 w-10 text-green-600" />
            </div>
            <DialogTitle className="text-3xl font-bold text-slate-800 mb-2">
              🎉 Congratulations!
            </DialogTitle>
            <DialogDescription className="text-slate-600 text-xl leading-relaxed">
              You have successfully completed this course!
            </DialogDescription>
          </DialogHeader>
          <div className="mt-8">
            <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-6 mb-8 border border-green-100/60 shadow-lg">
              <div className="text-center">
                <Trophy className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="text-slate-700 text-lg font-medium">
                  Outstanding achievement! You've completed all <span className="font-bold text-green-600">{totalLectures}</span> lectures.
                </p>
                <p className="text-slate-600 mt-2">You've earned this accomplishment through dedication and hard work!</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => navigate("/student-courses")}
                variant="outline"
                className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                My Courses
              </Button>
              <Button
                onClick={handleRewatchCourse}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                Rewatch Course
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default StudentViewCourseProgressPage