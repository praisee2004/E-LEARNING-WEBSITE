"use client"

import MediaProgressbar from "@/components/media-progress-bar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
// import { Badge } from "@/components/ui/badge"
import VideoPlayer from "@/components/video-player"
import { courseCurriculumInitialFormData } from "@/config"
import { InstructorContext } from "@/context/instructor-context"
import { mediaBulkUploadService, mediaDeleteService, mediaUploadService } from "@/services"
import { Upload, Plus, PlayCircle, Trash2, RefreshCw, Eye, EyeOff, Video, FileVideo, Sparkles, GripVertical, Clock, CheckCircle } from 'lucide-react'
import { useContext, useRef } from "react"

function CourseCurriculum() {
  const {
    courseCurriculumFormData,
    setCourseCurriculumFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = useContext(InstructorContext)

  const bulkUploadInputRef = useRef(null)

  function handleNewLecture() {
    setCourseCurriculumFormData([
      ...courseCurriculumFormData,
      {
        ...courseCurriculumInitialFormData[0],
      },
    ])
  }

  function handleCourseTitleChange(event, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData]
    cpyCourseCurriculumFormData[currentIndex] = {
      ...cpyCourseCurriculumFormData[currentIndex],
      title: event.target.value,
    }

    setCourseCurriculumFormData(cpyCourseCurriculumFormData)
  }

  function handleFreePreviewChange(currentValue, currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData]
    cpyCourseCurriculumFormData[currentIndex] = {
      ...cpyCourseCurriculumFormData[currentIndex],
      freePreview: currentValue,
    }

    setCourseCurriculumFormData(cpyCourseCurriculumFormData)
  }

  async function handleSingleLectureUpload(event, currentIndex) {
    const selectedFile = event.target.files[0]

    if (selectedFile) {
      const videoFormData = new FormData()
      videoFormData.append("file", selectedFile)

      try {
        setMediaUploadProgress(true)
        const response = await mediaUploadService(videoFormData, setMediaUploadProgressPercentage)
        if (response.success) {
          let cpyCourseCurriculumFormData = [...courseCurriculumFormData]
          cpyCourseCurriculumFormData[currentIndex] = {
            ...cpyCourseCurriculumFormData[currentIndex],
            videoUrl: response?.data?.url,
            public_id: response?.data?.public_id,
          }
          setCourseCurriculumFormData(cpyCourseCurriculumFormData)
          setMediaUploadProgress(false)
        }
      } catch (error) {
        console.log(error)
      }
    }
  }

  async function handleReplaceVideo(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData]
    const getCurrentVideoPublicId = cpyCourseCurriculumFormData[currentIndex].public_id

    const deleteCurrentMediaResponse = await mediaDeleteService(getCurrentVideoPublicId)

    if (deleteCurrentMediaResponse?.success) {
      cpyCourseCurriculumFormData[currentIndex] = {
        ...cpyCourseCurriculumFormData[currentIndex],
        videoUrl: "",
        public_id: "",
      }

      setCourseCurriculumFormData(cpyCourseCurriculumFormData)
    }
  }

  function isCourseCurriculumFormDataValid() {
    return courseCurriculumFormData.every((item) => {
      return item && typeof item === "object" && item.title.trim() !== "" && item.videoUrl.trim() !== ""
    })
  }

  function handleOpenBulkUploadDialog() {
    bulkUploadInputRef.current?.click()
  }

  function areAllCourseCurriculumFormDataObjectsEmpty(arr) {
    return arr.every((obj) => {
      return Object.entries(obj).every(([key, value]) => {
        if (typeof value === "boolean") {
          return true
        }
        return value === ""
      })
    })
  }

  async function handleMediaBulkUpload(event) {
    const selectedFiles = Array.from(event.target.files)
    const bulkFormData = new FormData()

    selectedFiles.forEach((fileItem) => bulkFormData.append("files", fileItem))

    try {
      setMediaUploadProgress(true)
      const response = await mediaBulkUploadService(bulkFormData, setMediaUploadProgressPercentage)

      if (response?.success) {
        let cpyCourseCurriculumFormdata = areAllCourseCurriculumFormDataObjectsEmpty(courseCurriculumFormData)
          ? []
          : [...courseCurriculumFormData]

        cpyCourseCurriculumFormdata = [
          ...cpyCourseCurriculumFormdata,
          ...response?.data.map((item, index) => ({
            videoUrl: item?.url,
            public_id: item?.public_id,
            title: `Lecture ${cpyCourseCurriculumFormdata.length + (index + 1)}`,
            freePreview: false,
          })),
        ]
        setCourseCurriculumFormData(cpyCourseCurriculumFormdata)
        setMediaUploadProgress(false)
      }
    } catch (e) {
      console.log(e)
    }
  }

  async function handleDeleteLecture(currentIndex) {
    let cpyCourseCurriculumFormData = [...courseCurriculumFormData]
    const getCurrentSelectedVideoPublicId = cpyCourseCurriculumFormData[currentIndex].public_id

    const response = await mediaDeleteService(getCurrentSelectedVideoPublicId)

    if (response?.success) {
      cpyCourseCurriculumFormData = cpyCourseCurriculumFormData.filter((_, index) => index !== currentIndex)

      setCourseCurriculumFormData(cpyCourseCurriculumFormData)
    }
  }

  const totalLectures = courseCurriculumFormData.length
  const completedLectures = courseCurriculumFormData.filter((item) => item.videoUrl && item.title.trim()).length
  const freePreviewCount = courseCurriculumFormData.filter((item) => item.freePreview).length

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium animate-pulse-glow">
          <Sparkles className="w-4 h-4 mr-2" />
          Course Curriculum Builder
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Structure Your Course Content</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Create engaging lectures with videos, organize your content, and set up free previews to attract students
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Lectures</p>
                <p className="text-3xl font-bold text-blue-900">{totalLectures}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold text-green-900">{completedLectures}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Free Previews</p>
                <p className="text-3xl font-bold text-purple-900">{freePreviewCount}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Card */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200/50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <PlayCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Course Lectures</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Upload and organize your course content</p>
              </div>
            </div>

            {/* Bulk Upload Button */}
            <div className="flex items-center space-x-3">
              <Input
                type="file"
                ref={bulkUploadInputRef}
                accept="video/*"
                multiple
                className="hidden"
                id="bulk-media-upload"
                onChange={handleMediaBulkUpload}
              />
              <Button
                variant="outline"
                className="border-purple-200 text-purple-600 hover:bg-purple-50 transition-all duration-200"
                onClick={handleOpenBulkUploadDialog}
              >
                <Upload className="w-4 h-4 mr-2" />
                Bulk Upload
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          {/* Add Lecture Button */}
          <div className="mb-8">
            <Button
              disabled={!isCourseCurriculumFormDataValid() || mediaUploadProgress}
              onClick={handleNewLecture}
              className="btn-gradient text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Lecture
            </Button>
          </div>

          {/* Progress Bar */}
          {mediaUploadProgress && (
            <div className="mb-8 animate-slide-up">
              <MediaProgressbar isMediaUploading={mediaUploadProgress} progress={mediaUploadProgressPercentage} />
            </div>
          )}

          {/* Lectures List */}
          <div className="space-y-6">
            {courseCurriculumFormData.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-2xl flex items-center justify-center">
                  <FileVideo className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No lectures yet</h3>
                <p className="text-gray-600 mb-4">Start building your course by adding your first lecture</p>
                <Button
                  onClick={handleNewLecture}
                  className="btn-gradient text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Lecture
                </Button>
              </div>
            ) : (
              courseCurriculumFormData.map((curriculumItem, index) => (
                <Card
                  key={index}
                  className="bg-white/50 backdrop-blur-sm border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    {/* Lecture Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-gray-400 cursor-move">
                          <GripVertical className="w-4 h-4" />
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-sm">{index + 1}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">Lecture {index + 1}</h3>
                            <p className="text-sm text-gray-500">
                              {curriculumItem.videoUrl ? "Video uploaded" : "No video yet"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="flex items-center space-x-2">
  {curriculumItem.videoUrl && curriculumItem.title.trim() && (
    <div className="bg-green-100 text-green-800 border border-green-200 rounded px-2 py-1 flex items-center text-sm">
      <CheckCircle className="w-3 h-3 mr-1" />
      Complete
    </div>
  )}
  {curriculumItem.freePreview && (
    <div className="bg-blue-100 text-blue-800 border border-blue-200 rounded px-2 py-1 flex items-center text-sm">
      <Eye className="w-3 h-3 mr-1" />
      Free Preview
    </div>
  )}
</div>

                    </div>

                    {/* Lecture Form */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                      <div className="lg:col-span-2">
                        <Label htmlFor={`title-${index + 1}`} className="text-sm font-medium text-gray-700 mb-2 block">
                          Lecture Title
                        </Label>
                        <Input
                          name={`title-${index + 1}`}
                          placeholder="Enter an engaging lecture title..."
                          className="w-full border-gray-300 focus:border-purple-500 focus:ring-purple-500 rounded-lg"
                          onChange={(event) => handleCourseTitleChange(event, index)}
                          value={courseCurriculumFormData[index]?.title}
                        />
                      </div>

                      <div className="flex items-end">
                        <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200 w-full">
                          <Switch
                            onCheckedChange={(value) => handleFreePreviewChange(value, index)}
                            checked={courseCurriculumFormData[index]?.freePreview}
                            id={`freePreview-${index + 1}`}
                          />
                          <Label htmlFor={`freePreview-${index + 1}`} className="text-sm font-medium text-gray-700">
                            Free Preview
                          </Label>
                          {courseCurriculumFormData[index]?.freePreview ? (
                            <Eye className="w-4 h-4 text-blue-500" />
                          ) : (
                            <EyeOff className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Video Section */}
                    <div className="space-y-4">
                      {courseCurriculumFormData[index]?.videoUrl ? (
                        <div className="space-y-4">
                          <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
                            <VideoPlayer
                              url={courseCurriculumFormData[index]?.videoUrl}
                              width="100%"
                              height="300px"
                            />
                          </div>

                          <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                <CheckCircle className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="font-medium text-green-900">Video uploaded successfully</p>
                                <p className="text-sm text-green-700">Your lecture is ready for students</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleReplaceVideo(index)}
                                className="border-orange-200 text-orange-600 hover:bg-orange-50"
                              >
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Replace
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteLecture(index)}
                                className="border-red-200 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-purple-300 hover:bg-purple-50/50 transition-all duration-200">
                          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                            <Upload className="w-8 h-8 text-white" />
                          </div>
                          <h4 className="text-lg font-medium text-gray-900 mb-2">Upload Lecture Video</h4>
                          <p className="text-gray-600 mb-4">Select a video file to upload for this lecture</p>
                          <Input
                            type="file"
                            accept="video/*"
                            onChange={(event) => handleSingleLectureUpload(event, index)}
                            className="max-w-md mx-auto file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                          />
                          <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-gray-500">
                            <span>• MP4, MOV, AVI</span>
                            <span>• Max 500MB</span>
                            <span>• HD quality recommended</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-indigo-900 mb-2">Pro Tips for Great Lectures</h3>
              <ul className="text-sm text-indigo-700 space-y-1">
                <li>• Keep lectures focused and under 15 minutes for better engagement</li>
                <li>• Use clear, descriptive titles that tell students what they'll learn</li>
                <li>• Mark your best content as free preview to attract more students</li>
                <li>• Upload high-quality videos with good audio for professional appearance</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CourseCurriculum
