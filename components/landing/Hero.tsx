// components/landing/Hero.tsx
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Eye } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white dark:from-black dark:via-blue-950/20 dark:to-black py-20 sm:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-neutral-200/50 dark:bg-grid-neutral-800/50 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/50 px-4 py-1.5">
              <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                🚀 IoT-Based Public Monitoring System
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-neutral-900 dark:text-white">Smart </span>
              <span className="text-blue-600">Shauch</span>
              <br />
              <span className="text-neutral-900 dark:text-white">Real-Time Public</span>
              <br />
              <span className="text-neutral-900 dark:text-white">Monitoring</span>
            </h1>
            
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-lg">
              Advanced IoT-based sanitation monitoring system providing real-time data, 
              predictive maintenance, and intelligent alerts for public facilities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/login">
                  Access Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#features">
                  Learn More
                </Link>
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Real-time</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">24/7 Monitoring</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Dashboard Preview */}
          <div className="relative lg:block hidden">
            <div className="relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl overflow-hidden">
              <div className="h-3 bg-gradient-to-r from-blue-600 to-blue-400" />
              <div className="p-6">
                <div className="space-y-4">
                  {/* Mock Dashboard Preview */}
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-16 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
                    ))}
                  </div>
                  <div className="h-32 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
                    <div className="h-20 rounded-lg bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}