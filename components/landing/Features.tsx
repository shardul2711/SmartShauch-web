// components/landing/Features.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Radio, 
  Gauge, 
  BellRing, 
  BarChart3, 
  Clock, 
  ShieldCheck 
} from "lucide-react";

const features = [
  {
    title: "Real-Time Monitoring",
    description: "Live data streaming from IoT sensors across all public facilities with instant updates.",
    icon: Radio,
  },
  {
    title: "Predictive Analytics",
    description: "AI-powered predictions for maintenance needs and usage patterns.",
    icon: Gauge,
  },
  {
    title: "Instant Alerts",
    description: "Automated notifications for anomalies, maintenance requirements, and emergencies.",
    icon: BellRing,
  },
  {
    title: "Comprehensive Reports",
    description: "Detailed analytics and customizable reports for informed decision-making.",
    icon: BarChart3,
  },
  {
    title: "Historical Data",
    description: "Access to complete historical data for trend analysis and compliance.",
    icon: Clock,
  },
  {
    title: "Secure Access",
    description: "Role-based access control with enterprise-grade security protocols.",
    icon: ShieldCheck,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-neutral-50 dark:bg-neutral-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Powerful Features for{" "}
            <span className="text-blue-600">Smart Monitoring</span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Everything you need to monitor, analyze, and maintain public facilities efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl text-neutral-900 dark:text-white">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-neutral-600 dark:text-neutral-400">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}