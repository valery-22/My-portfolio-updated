"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface AvailabilityBadgeProps {
  className?: string
  available?: boolean
  text?: string
  showEmoji?: boolean
  size?: "sm" | "md" | "lg"
}

export default function AvailabilityBadge({
  className,
  available = true,
  text = "Available for new opportunities",
  showEmoji = true,
  size = "md",
}: AvailabilityBadgeProps) {
  const [isHovered, setIsHovered] = useState(false)

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  }

  return (
    <Badge
      variant="secondary"
      className={cn(
        "bg-gradient-to-r from-green-50 to-blue-50 text-green-700 border-green-200 font-medium inline-flex items-center gap-2 transition-all duration-300",
        sizeClasses[size],
        isHovered && "shadow-md transform -translate-y-0.5",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={cn("w-2 h-2 rounded-full", available ? "bg-green-500 animate-pulse" : "bg-gray-400")}></span>
      {showEmoji && <span className={isHovered ? "animate-wave" : ""}>👋</span>}
      {text}
    </Badge>
  )
}
