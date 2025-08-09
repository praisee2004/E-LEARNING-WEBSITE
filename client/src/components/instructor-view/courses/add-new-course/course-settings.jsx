"use client"

import MediaProgressbar from "@/components/media-progress-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
import { InstructorContext } from "@/context/instructor-context"
import { mediaUploadService } from "@/services"
import { Upload, ImageIcon, X, Check, Camera, Sparkles, Eye, RefreshCw } from "lucide-react"
import { useContext, useState, useRef } from "react"

function CourseSettings() {
  const [isDragOver, setIsDragOver] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)

  const {
    courseLandingFormData,
    setCourseLandingFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = useContext(InstructorContext)
  async function handleImageUploadChange(event) {
    const selectedImage = event.target.files[0]
    if (selectedImage) {
      await uploadImage(selectedImage)
    }
  }

  async function uploadImage(file) {
    // Validate file type and size
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      // 5MB limit
      alert("Image size should be less than 5MB")
      return
    }

    const imageFormData = new FormData()
    imageFormData.append("file", file)

    try {
      setMediaUploadProgress(true)
      const response = await mediaUploadService(imageFormData, setMediaUploadProgressPercentage)

      if (response.success) {
        setCourseLandingFormData({
          ...courseLandingFormData,
          image: response.data.url,
        })
        setMediaUploadProgress(false)
      }
    } catch (e) {
      console.log(e)
      setMediaUploadProgress(false)
    }
  }

  function handleDragOver(e) {
    e.preventDefault()
    setIsDragOver(true)
  }

  function handleDragLeave(e) {
    e.preventDefault()
    setIsDragOver(false)
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragOver(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      uploadImage(files[0])
    }
  }

  function handleRemoveImage() {
    setCourseLandingFormData({
      ...courseLandingFormData,
      image: "",
    })
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  function handleReplaceImage() {
    fileInputRef.current?.click()
  }

  const hasImage = courseLandingFormData?.image

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium animate-pulse-glow">
          <Sparkles className="w-4 h-4 mr-2" />
          Course Visual Settings
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Make Your Course Stand Out</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload an eye-catching course thumbnail that represents your content and attracts students
        </p>
      </div>

      {/* Main Upload Card */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Course Thumbnail</CardTitle>
                <p className="text-sm text-gray-600 mt-1">Recommended: 1280x720px, Max: 5MB</p>
              </div>
            </div>
            {hasImage && (
              <div className="bg-green-100 text-green-800 border-green-200">
                <Check className="w-3 h-3 mr-1" />
                Image Uploaded
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-8">
          {/* Progress Bar */}
          {mediaUploadProgress && (
            <div className="mb-6 animate-slide-up">
              <MediaProgressbar isMediaUploading={mediaUploadProgress} progress={mediaUploadProgressPercentage} />
            </div>
          )}

          {hasImage ? (
            /* Image Preview Section */
            <div className="space-y-6 animate-scale-in">
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={courseLandingFormData.image || "/placeholder.svg"}
                    alt="Course thumbnail"
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-3">
                      <Button
                        size="sm"
                        className="bg-white/90 text-gray-900 hover:bg-white"
                        onClick={handleReplaceImage}
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Replace
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        className="bg-red-500/90 hover:bg-red-600"
                        onClick={handleRemoveImage}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Actions */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Image uploaded successfully</p>
                    <p className="text-sm text-gray-600">Your course thumbnail is ready</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>
          ) : (
            /* Upload Section */
            <div className="space-y-6">
              {/* Drag & Drop Area */}
              <div
                className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
                  isDragOver
                    ? "border-purple-400 bg-purple-50 scale-105"
                    : "border-gray-300 hover:border-purple-300 hover:bg-purple-50/50"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="space-y-4 animate-scale-in">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Upload className="w-8 h-8 text-white" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {isDragOver ? "Drop your image here" : "Upload Course Thumbnail"}
                    </h3>
                    <p className="text-gray-600 mb-4">Drag and drop an image, or click to browse</p>
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                      <span>• JPG, PNG, GIF</span>
                      <span>• Max 5MB</span>
                      <span>• 1280x720px recommended</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="btn-gradient text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Choose Image
                  </Button>
                </div>

                {/* Hidden File Input */}
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUploadChange}
                  className="hidden"
                />
              </div>

              {/* Upload Tips */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
                    <ImageIcon className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-medium text-blue-900 mb-1">High Quality</h4>
                  <p className="text-sm text-blue-700">Use high-resolution images for better visual appeal</p>
                </div>

                <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mb-3">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-medium text-green-900 mb-1">Relevant Content</h4>
                  <p className="text-sm text-green-700">Choose images that represent your course topic</p>
                </div>

                <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mb-3">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-medium text-purple-900 mb-1">Eye-catching</h4>
                  <p className="text-sm text-purple-700">Make it stand out to attract more students</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Settings Card */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </div>
            <span>Image Guidelines</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Recommended Specifications</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Aspect ratio: 16:9 (1280x720px)
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  File size: Under 5MB
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Format: JPG, PNG, or GIF
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  High resolution for clarity
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Best Practices</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <Sparkles className="w-4 h-4 text-purple-500 mr-2" />
                  Use bright, contrasting colors
                </li>
                <li className="flex items-center">
                  <Sparkles className="w-4 h-4 text-purple-500 mr-2" />
                  Include relevant course elements
                </li>
                <li className="flex items-center">
                  <Sparkles className="w-4 h-4 text-purple-500 mr-2" />
                  Avoid cluttered designs
                </li>
                <li className="flex items-center">
                  <Sparkles className="w-4 h-4 text-purple-500 mr-2" />
                  Test on different screen sizes
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CourseSettings
