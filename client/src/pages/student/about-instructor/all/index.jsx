import { useEffect, useState } from "react";
import { fetchAllInstructorsService } from "@/services";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";

export default function AllInstructors() {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchInstructors() {
      setLoading(true);
      const response = await fetchAllInstructorsService();
      if (response?.success) setInstructors(response.data);
      setLoading(false);
    }
    fetchInstructors();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-12 text-lg text-gray-500">
        Loading instructors...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-12 px-4 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-slate-800 mb-10">Meet Our Instructors</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {instructors.map((instructor) => (
          <Card key={instructor._id} className="rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-md">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center mb-4">
                <User className="w-10 h-10 text-slate-400" />
              </div>
              <div className="text-xl font-semibold text-slate-800 mb-1">{instructor.userName}</div>
              <div className="text-slate-500 text-sm mb-4">{instructor.userEmail}</div>
              <Button
                onClick={() => navigate(`/student/about-instructor/${instructor._id}`)}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-xl font-medium shadow-md hover:from-blue-700 hover:to-indigo-700 transition-all"
              >
                View Profile
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
} 