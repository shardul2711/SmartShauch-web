// components/landing/Footer.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">SS</span>
              </div>
              <span className="text-xl font-semibold text-neutral-900 dark:text-white">
                Smart<span className="text-blue-600">Shauch</span>
              </span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              IoT-based public monitoring system ensuring cleanliness and efficiency in public facilities.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-neutral-500 hover:text-blue-600 transition-colors">
                <Github className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Features", "Statistics", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-blue-600 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                <Mail className="h-4 w-4 text-blue-600" />
                <span>support@smartshauch.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                <Phone className="h-4 w-4 text-blue-600" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                <MapPin className="h-4 w-4 text-blue-600" />
                <span>123 Tech Park, Innovation City</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Stay Updated</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Subscribe to our newsletter for updates and insights.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-white dark:bg-black border-neutral-200 dark:border-neutral-800"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              © 2024 Smart Shauch. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-blue-600">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-blue-600">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}