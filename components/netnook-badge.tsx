"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function NetnookBadge() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-fade-in-up">
      <div className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 shadow-lg border border-slate-700 backdrop-blur-sm">
        <span className="text-sm font-medium text-white">
          Built with{" "}
          <span className="font-bold bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">
            Netnook Solution
          </span>
        </span>
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white transition-colors"
          aria-label="Close badge"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
