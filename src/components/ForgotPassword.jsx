import { useState } from "react";
import { supabase } from '@/lib/customSupabaseClient';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

export default function ForgotPassword({ setShowForgotPassword }) {
  const [email, setEmail] = useState("");
  const onForgotPassword = async (e) => {
  e.preventDefault();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`, // 👈 where user will go after clicking email link
  });

  if (error) {
    toast({ title: "Error", description: error.message, variant: "destructive" });
  } else {
    toast({ title: "Check your email", description: "We've sent you a password reset link." });
    setShowForgotPassword(false);
  }
};


  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-xl font-semibold text-center mb-4">Reset Password</h2>
      <form onSubmit={onForgotPassword} className="space-y-4">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" className="w-full">
          Send Reset Link
        </Button>
      </form>
    </div>
  );
}
