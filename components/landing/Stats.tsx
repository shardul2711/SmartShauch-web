// components/landing/Stats.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "Active Sensors", value: 1250, suffix: "+" },
  { label: "Facilities Monitored", value: 48, suffix: "" },
  { label: "Alerts Resolved", value: 5000, suffix: "+" },
  { label: "Data Points/Day", value: "1M", suffix: "+" },
];

function Counter({ value, suffix }: { value: number | string; suffix: string }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (typeof value === "number") {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [value]);

  return (
    <span>
      {typeof value === "number" ? count.toLocaleString() : value}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}