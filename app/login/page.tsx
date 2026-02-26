// app/login/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/login-04";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error("Session check error:", error);
          if (mounted) setIsCheckingSession(false);
          return;
        }

        if (session?.user) {
          const isAdmin = session.user.email?.toLowerCase().endsWith("@gov.com");
          router.push(isAdmin ? "/admin/dashboard" : "/dashboard");
        } else {
          if (mounted) setIsCheckingSession(false);
        }
      } catch (error) {
        console.error("Session check error:", error);
        if (mounted) setIsCheckingSession(false);
      }
    };

    checkSession();

    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const isAdmin = session.user.email?.toLowerCase().endsWith("@gov.com");
        router.push(isAdmin ? "/admin/dashboard" : "/dashboard");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        if (authError.message.includes("Invalid login credentials")) {
          toast.error("Invalid email or password");
        } else if (authError.message.includes("Email not confirmed")) {
          toast.error("Please verify your email address before logging in");
        } else {
          toast.error(authError.message);
        }
        return;
      }

      if (authData.user) {
        const isAdmin = email.toLowerCase().endsWith("@gov.com");
        
        // Update user role
        const { error: updateError } = await supabase
          .from("users")
          .upsert({ 
            id: authData.user.id,
            email: email,
            role: isAdmin ? "admin" : "user",
            last_login: new Date().toISOString()
          }, { 
            onConflict: 'email' 
          });

        if (updateError) {
          console.error("Error updating user role:", updateError);
        }

        toast.success("Login successful!");
        
        // Use the auth state listener to handle redirect instead
        // The redirect will be handled by the onAuthStateChange listener
      }
    } catch (error: any) {
      toast.error(error.message || "Login failed");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-950">
      <LoginForm 
        onSubmit={handleLogin}
        isLoading={isLoading}
      />
    </div>
  );
}