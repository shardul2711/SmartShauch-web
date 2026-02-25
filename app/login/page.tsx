// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/login-04";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Sign in with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      // Check if user is admin based on email domain
      const isAdmin = email.toLowerCase().endsWith("@gov.com");

      if (authData.user) {
        // Update user role in your users table based on email domain
        const { error: updateError } = await supabase
          .from("users")
          .update({ role: isAdmin ? "admin" : "user" })
          .eq("email", email);

        if (updateError) {
          console.error("Error updating user role:", updateError);
        }

        toast.success("Login successful!");
        
        // Redirect based on role
        if (isAdmin) {
          router.push("/admin/dashboard");
        } else {
          router.push("/dashboard"); // Regular user dashboard
        }
      }
    } catch (error: any) {
      toast.error(error.message || "Invalid credentials");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-950">
      <LoginForm 
        onSubmit={handleLogin}
        isLoading={isLoading}
      />
    </div>
  );
}