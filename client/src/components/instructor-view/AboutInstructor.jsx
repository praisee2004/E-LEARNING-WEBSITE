import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { User, Users } from "lucide-react"
import { getInstructorProfileService, updateInstructorProfileService } from "@/services"
import { useNavigate, useParams } from "react-router-dom"

function AboutInstructor({ instructorId, courses, readOnly }) {
  const [about, setAbout] = useState("")
  const [studies, setStudies] = useState("")
  const [profilePic, setProfilePic] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [editMode, setEditMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    async function fetchProfile() {
      setLoading(true)
      try {
        const response = await getInstructorProfileService(instructorId)
        if (response?.success && response.data) {
          setAbout(response.data.about || "")
          setStudies(response.data.studies || "")
          setProfilePic(response.data.profilePic || "")
          setName(response.data.userName || "Instructor Name")
          setEmail(response.data.userEmail || "instructor@email.com")
        }
      } catch (err) {
        alert("Failed to load profile. Please try again.")
      }
      setLoading(false)
    }
    if (instructorId) fetchProfile()
  }, [instructorId])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateInstructorProfileService({ about, studies, profilePic }, instructorId)
      setEditMode(false)
    } catch (err) {
      alert("Failed to save profile. Please try again.")
    }
    setSaving(false)
  }

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePic(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 via-sky-50 to-cyan-50">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-violet-200 border-t-violet-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-cyan-400 rounded-full animate-spin animation-delay-75"></div>
          <p className="mt-6 text-xl font-semibold text-gray-700 animate-pulse">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-50 via-cyan-50 to-teal-100 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <Card className="overflow-hidden rounded-3xl shadow-2xl border-0 bg-white/80 backdrop-blur-xl ring-1 ring-white/20 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1">
          {/* Header Section */}
          <CardHeader className="relative bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-700 p-10 text-white overflow-hidden">
            {/* Background Pattern */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            />
            <div className="relative flex flex-col items-center space-y-6">
              {/* Profile Picture */}
              <div className="relative group">
                {profilePic ? (
                  <img
                    src={profilePic}
                    alt="Profile"
                    className="w-36 h-36 rounded-full object-cover border-6 border-white/30 shadow-2xl ring-8 ring-white/20 group-hover:ring-white/40 transition-all duration-300 transform group-hover:scale-105"
                  />
                ) : (
                  <div className="w-36 h-36 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-6 border-white/30 shadow-2xl ring-8 ring-white/20 group-hover:ring-white/40 transition-all duration-300 transform group-hover:scale-105">
                    <User className="w-20 h-20 text-white/80" />
                  </div>
                )}
                {editMode && (
                  <label className="absolute -bottom-2 -right-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-white rounded-full p-3 cursor-pointer shadow-lg hover:from-emerald-500 hover:to-cyan-500 transition-all duration-300 transform hover:scale-110">
                    <Input type="file" accept="image/*" className="hidden" onChange={handleProfilePicChange} />
                    <span className="text-sm font-bold">📷</span>
                  </label>
                )}
              </div>
              {/* Name and Email */}
              <div className="text-center space-y-2">
                <CardTitle className="text-4xl font-black text-white mb-2 tracking-tight drop-shadow-lg">
                  {name}
                </CardTitle>
                <div className="text-white/90 text-lg font-medium bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  {email}
                </div>
              </div>
            </div>
          </CardHeader>

          {/* Content Section */}
          <CardContent className="p-10 space-y-10 bg-gradient-to-b from-white to-gray-50/50">
            {/* About Section */}
            <div className="group">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">About</span>
                <span className="block w-3 h-3 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full animate-pulse shadow-lg"></span>
              </h3>
              {editMode ? (
                <Textarea
                  value={about}
                  onChange={e => setAbout(e.target.value)}
                  className="w-full min-h-[120px] rounded-2xl border-2 border-gray-200 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition-all duration-300 bg-white/70 backdrop-blur-sm text-lg resize-none"
                  placeholder="Share your story, experience, and passion for teaching..."
                />
              ) : (
                <div className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-2xl border-2 border-gray-100 shadow-inner">
                  <p className="text-gray-700 whitespace-pre-line text-lg leading-relaxed">
                    {about || <span className="italic text-gray-400 text-center block py-4">✨ No about information provided yet. Click edit to add your story!</span>}
                  </p>
                </div>
              )}
            </div>

            {/* Studies Section */}
            <div className="group border-t-2 border-gray-100 pt-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Studies</span>
                <span className="block w-3 h-3 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full animate-pulse shadow-lg"></span>
              </h3>
              {editMode ? (
                <Input
                  value={studies}
                  onChange={e => setStudies(e.target.value)}
                  className="w-full rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all duration-300 bg-white/70 backdrop-blur-sm text-lg py-4"
                  placeholder="Your education, degrees, certifications..."
                />
              ) : (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-100 shadow-inner">
                  <p className="text-gray-700 text-lg font-medium">
                    {studies || <span className="italic text-gray-400 text-center block py-2">🎓 No studies information provided yet.</span>}
                  </p>
                </div>
              )}
            </div>

            {/* Courses Section */}
            <div className="group border-t-2 border-gray-100 pt-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Courses by Instructor</span>
                <span className="block w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse shadow-lg"></span>
              </h3>
              <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 p-6 rounded-2xl border-2 border-emerald-100 shadow-inner">
                {courses && courses.length > 0 ? (
                  <div className="grid gap-3">
                    {courses.map((course, idx) => (
                      <Card
                        key={course.courseId || course._id}
                        className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-emerald-200 hover:border-emerald-300 hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer group">
                        <span className="text-gray-800 font-semibold text-lg group-hover:text-emerald-700 transition-colors">
                          📚 {course.title}
                        </span>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 italic text-center py-6 text-lg">📝 No courses created yet. Start building your first course!</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            {!readOnly && (
              <div className="flex justify-end gap-4 pt-8 border-t-2 border-gray-100">
                {editMode ? (
                  <>
                    <Button 
                      variant="outline" 
                      onClick={() => setEditMode(false)} 
                      disabled={saving} 
                      className="rounded-2xl border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400 px-8 py-3 font-semibold text-lg transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleSave} 
                      className="rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white px-8 py-3 font-bold text-lg shadow-xl hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-2xl" 
                      disabled={saving}
                    >
                      {saving ? (
                        <span className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Saving...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          💾 Save Changes
                        </span>
                      )}
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={() => setEditMode(true)} 
                    className="rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white px-8 py-3 font-bold text-lg shadow-xl hover:from-violet-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-2xl"
                  >
                    <span className="flex items-center gap-2">
                      ✏️ Edit Profile
                    </span>
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AboutInstructor;