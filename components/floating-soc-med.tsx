"use client"

import { useState } from "react"
import { Phone, X, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/AnilaoScubaDiveCenter",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    bgColor: "bg-blue-600 hover:bg-blue-700",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/asdcanilao",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.072-4.948.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    bgColor: "bg-pink-600 hover:bg-pink-700",
  },
  {
    name: "Viber",
    url: "viber://chat?number=+639054352513",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.294 4.177.693 6.698.623 9.82c-.06 3.11-.13 8.95 5.5 10.541v2.42s-.038.97.602.584c.64-.387 2.85-1.8 4.353-3.003C18.421 19.65 23.5 15.444 23.5 9.82c0-5.624-5.08-9.818-12.102-9.818zM12.025 2.32c5.687 0 9.775 3.274 9.775 7.5 0 4.227-4.088 7.5-9.775 7.5-.665 0-1.312-.06-1.942-.151-.573.394-1.823 1.22-2.871 1.892-.356.228-.74-.228-.74-.228l.013-1.892C4.045 15.44 2.25 12.887 2.25 9.82c0-4.226 4.088-7.5 9.775-7.5zm.23 2.265c-.347 0-.627.28-.627.627s.28.627.627.627c2.456 0 4.45 1.994 4.45 4.45 0 .347.28.627.627.627s.627-.28.627-.627c0-3.15-2.554-5.704-5.704-5.704zm-3.91 1.98c-.48-.174-.974.093-1.142.627-.168.534.093 1.028.627 1.196.534.168 1.028-.093 1.196-.627.168-.534-.093-1.028-.627-1.196zm7.82 0c-.534.168-.795.662-.627 1.196.168.534.662.795 1.196.627.534-.168.795-.662.627-1.196-.168-.534-.662-.795-1.196-.627z" />
      </svg>
    ),
    bgColor: "bg-purple-600 hover:bg-purple-700",
  },
  {
    name: "Telegram",
    url: "https://t.me/asdcanilao",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
    bgColor: "bg-blue-500 hover:bg-blue-600",
  },
  {
    name: "Phone",
    url: "tel:+639054352513",
    icon: <Phone className="w-5 h-5" />,
    bgColor: "bg-green-600 hover:bg-green-700",
  },
]

export function FloatingSocMed() {
  const [isExpanded, setIsExpanded] = useState(false)
  const pathname = usePathname()

  const isAdminPage = pathname.startsWith("/admin") || pathname.startsWith("/dashboard")
  const isAuthPage = pathname === "/login" || pathname === "/register"

  // If on an admin or auth page, don't show navigation
  if (isAdminPage || isAuthPage) {
    return null
  }

  return (
    <>
      {/* Desktop version - shows all social icons vertically */}
      <div className="hidden lg:fixed lg:right-4 lg:top-1/2 lg:-translate-y-1/2 lg:z-50 lg:flex lg:flex-col lg:gap-3">
        {socialLinks.map((link) => (
          <Button
            key={link.name}
            asChild
            size="icon"
            className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${link.bgColor} text-white border-2 border-white/20`}
          >
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="flex items-center justify-center"
            >
              {link.icon}
            </a>
          </Button>
        ))}
      </div>

      {/* Mobile version - shows only one global icon */}
      <div className="lg:hidden fixed right-4 top-1/2 -translate-y-1/2 z-50">
        {/* Global Social Icon */}
        <Button
          onClick={() => setIsExpanded(!isExpanded)}
          size="icon"
          className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
            isExpanded
              ? "bg-gray-600 hover:bg-gray-700 rotate-45"
              : "bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          } text-white border-2 border-white/20`}
        >
          {isExpanded ? <X className="w-6 h-6" /> : <Share2 className="w-6 h-6" />}
        </Button>

        {/* Expanded Social Links - appears above the global icon */}
        <div
          className={`absolute bottom-16 right-0 flex flex-col-reverse gap-3 transition-all duration-300 ${
            isExpanded ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          {socialLinks.map((link, index) => (
            <Button
              key={link.name}
              asChild
              size="icon"
              className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${link.bgColor} text-white border-2 border-white/20 animate-in slide-in-from-bottom-2`}
              style={{
                animationDelay: isExpanded ? `${index * 100}ms` : "0ms",
              }}
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                className="flex items-center justify-center"
              >
                {link.icon}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </>
  )
}
