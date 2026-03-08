"use client"

import { cn } from "@/lib/utils"

interface IconProps {
  className?: string
  size?: number
}

// Custom Syni Icon System - Rounded geometry, 2px stroke, orange accents

export function LoadsIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Route/Lane connection icon */}
      <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="18" cy="18" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M9 6H15C16.6569 6 18 7.34315 18 9V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="18" cy="18" r="1" className="fill-primary" />
    </svg>
  )
}

export function BrokersIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Handshake / business partnership icon */}
      <path
        d="M4 11L8 7L12 11L16 7L20 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M4 11V17C4 18.1046 4.89543 19 6 19H18C19.1046 19 20 18.1046 20 17V11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="12" cy="14" r="2" className="fill-primary" />
    </svg>
  )
}

export function DriversIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Truck communication icon */}
      <rect x="2" y="10" width="14" height="8" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M16 14H19L21 16V18H16V14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
      <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="2" fill="none" />
      {/* Signal waves */}
      <path d="M7 6C8.5 4.5 10.5 4.5 12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="stroke-primary" />
      <path d="M5 4C7.5 1.5 11.5 1.5 14 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

export function DocumentsIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Signed contract icon */}
      <path
        d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
      <path d="M8 13H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 17H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Signature/checkmark accent */}
      <path d="M15 16L16.5 17.5L19 14" className="stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CopilotIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Neural node / AI signal icon */}
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="1.5" className="fill-primary" />
      {/* Connection nodes */}
      <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="4" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="20" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="12" cy="20" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Connection lines */}
      <path d="M12 8V6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 12H6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 12H18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 16V18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function DispatchRadioIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dispatch radio / message icon */}
      <rect x="3" y="6" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="10" cy="13" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="10" cy="13" r="1" className="fill-primary" />
      {/* Antenna */}
      <path d="M17 10L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="4" r="1.5" className="fill-primary" />
      {/* Signal waves */}
      <path d="M18 8C19 7 19 6 18 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}

export function RouteIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Origin marker */}
      <circle cx="5" cy="5" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="5" cy="5" r="1" className="fill-primary" />
      {/* Route line */}
      <path
        d="M5 8V14C5 16.2091 6.79086 18 9 18H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 2"
        fill="none"
      />
      {/* Destination marker */}
      <path
        d="M19 14C19 16.7614 16.7614 21 14 21C11.2386 21 9 16.7614 9 14C9 11.2386 11.2386 9 14 9C16.7614 9 19 11.2386 19 14Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="14" cy="14" r="2" className="fill-primary" />
    </svg>
  )
}

export function ProfitIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dollar with trend arrow */}
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M12 7V17M9 9.5C9 8.67157 10.3431 8 12 8C13.6569 8 15 8.67157 15 9.5C15 10.3284 13.6569 11 12 11C10.3431 11 9 11.6716 9 12.5C9 13.3284 10.3431 14 12 14C13.6569 14 15 14.6716 15 15.5C15 16.3284 13.6569 17 12 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Trend indicator */}
      <path d="M18 5L21 2M21 2H18M21 2V5" className="stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CallIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 16.92V19.92C22 20.4835 21.7788 21.0241 21.3839 21.4295C20.989 21.8349 20.4545 22.0697 19.892 22.084C16.4395 22.4512 13.1097 21.8847 10.108 20.5C7.34151 19.2392 4.97117 17.3111 3.22 14.88C1.69995 11.7683 1.13331 8.29697 1.58 4.91C1.59426 4.34749 1.82903 3.81301 2.23446 3.41811C2.63988 3.02322 3.18044 2.80145 3.743 2.80003H6.743C7.72717 2.79003 8.57467 3.5025 8.743 4.47003C8.88792 5.35859 9.12951 6.22912 9.463 7.07003C9.73063 7.7463 9.55463 8.51803 9.02 9.00003L7.75 10.27C9.31 13.06 11.61 15.36 14.4 16.92L15.67 15.65C16.152 15.1154 16.9238 14.9394 17.6 15.207C18.4409 15.5405 19.3114 15.7821 20.2 15.927C21.1775 16.097 21.995 16.9573 21.985 17.95L22 16.92Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export function AssignIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* User assignment icon */}
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M3 21V19C3 16.7909 4.79086 15 7 15H11C13.2091 15 15 16.7909 15 19V21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Arrow/assignment indicator */}
      <path d="M16 11H22M22 11L19 8M22 11L19 14" className="stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function UploadIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
      {/* Upload arrow */}
      <path d="M12 18V12M12 12L9 15M12 12L15 15" className="stroke-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LiveIndicator({ className, isLive = true }: { className?: string; isLive?: boolean }) {
  return (
    <span className={cn("relative flex h-2.5 w-2.5", className)}>
      {isLive && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
      )}
      <span className={cn(
        "relative inline-flex h-2.5 w-2.5 rounded-full",
        isLive ? "bg-success" : "bg-muted-foreground"
      )} />
    </span>
  )
}

// Operational system icons

export function SystemStatusIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="6.5" cy="6.5" r="1" className="fill-primary" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-success" />
      <circle cx="6.5" cy="17.5" r="1" className="fill-warning" />
      <circle cx="17.5" cy="17.5" r="1" className="fill-info" />
    </svg>
  )
}

export function AlertPulseIcon({ className, size = 24, pulse = false }: IconProps & { pulse?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", pulse && "animate-pulse", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.29 3.86L1.82 18C1.64 18.31 1.55 18.67 1.56 19.04C1.58 19.4 1.7 19.76 1.91 20.06C2.12 20.35 2.41 20.59 2.74 20.74C3.08 20.89 3.45 20.95 3.82 20.91H20.18C20.55 20.95 20.92 20.89 21.26 20.74C21.59 20.59 21.88 20.35 22.09 20.06C22.3 19.76 22.42 19.4 22.44 19.04C22.45 18.67 22.36 18.31 22.18 18L13.71 3.86C13.53 3.56 13.28 3.31 12.97 3.14C12.67 2.97 12.33 2.88 11.99 2.88C11.65 2.88 11.31 2.97 11.01 3.14C10.7 3.31 10.46 3.56 10.29 3.86Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M12 9V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" className="fill-primary" />
    </svg>
  )
}

export function FleetIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Multiple trucks indicating fleet */}
      <rect x="2" y="12" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M12 15H14L16 17V18H12V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
      <circle cx="5" cy="18" r="1.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="13" cy="18" r="1.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      {/* Second truck (background) */}
      <rect x="6" y="6" width="10" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M16 8H18L20 10V11H16V8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" opacity="0.5" />
      {/* Signal */}
      <circle cx="4" cy="4" r="1" className="fill-primary" />
      <path d="M6 4C7 3 8 3 9 4" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function DispatchCenterIcon({ className, size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn("text-current", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Control center monitor */}
      <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M8 20H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 16V20" stroke="currentColor" strokeWidth="2" />
      {/* Dashboard elements */}
      <circle cx="7" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="11" y="7" width="7" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="11" y="11" width="5" height="2" rx="0.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="7" cy="9" r="0.5" className="fill-primary" />
    </svg>
  )
}
