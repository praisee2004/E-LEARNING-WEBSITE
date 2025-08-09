import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { requestResetOtpService, resetPasswordService } from "@/services";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);
  const [userEmail, setUserEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  async function handleSendOtp(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await requestResetOtpService({ userEmail });
      if (data.success) {
        toast({ title: "OTP Sent!", description: "Check your email for the OTP." });
        setStep(2);
      } else {
        toast({ title: "Error", description: data.message || "Could not send OTP.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Error", description: "An error occurred. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await resetPasswordService({ userEmail, newPassword, otp });
      if (data.success) {
        toast({ title: "Password Reset Successful!", description: "You can now log in with your new password." });
        navigate("/auth");
      } else {
        toast({ title: "Reset Failed", description: data.message || "Could not reset password.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Reset Failed", description: "An error occurred. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-md p-6">
        <CardHeader>
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>
            {step === 1
              ? "Enter your email to receive an OTP."
              : "Enter the OTP sent to your email and your new password."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border rounded px-3 py-2"
                  value={userEmail}
                  onChange={e => setUserEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Sending OTP..." : "Send OTP"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border rounded px-3 py-2"
                  value={userEmail}
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">OTP</label>
                <input
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">New Password</label>
                <input
                  type="password"
                  className="w-full border rounded px-3 py-2"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Resetting..." : "Reset Password"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 