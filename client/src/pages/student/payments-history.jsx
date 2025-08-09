import { useEffect, useState, useContext } from "react";
import { AuthContext } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchStudentPaymentsHistoryService } from "@/services";

export default function PaymentsHistoryPage() {
  const { auth } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPayments() {
      setLoading(true);
      const response = await fetchStudentPaymentsHistoryService(auth?.user?._id);
      if (response?.success) {
        setPayments(response.data);
      }
      setLoading(false);
    }
    if (auth?.user?._id) fetchPayments();
  }, [auth?.user?._id]);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-2xl p-6 mt-8">
        <CardHeader>
          <CardTitle>Payments History</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-32 w-full" />
          ) : payments.length === 0 ? (
            <div className="text-center text-gray-500">No payments found.</div>
          ) : (
            <div className="space-y-4">
              {payments.map((payment) => (
                <div key={payment._id} className="border rounded p-4 flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-medium text-lg">{payment.courseTitle}</div>
                    <div className="text-sm text-gray-500">{new Date(payment.date).toLocaleString()}</div>
                  </div>
                  <div className="font-semibold text-green-600 text-lg mt-2 md:mt-0">${payment.amount}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 