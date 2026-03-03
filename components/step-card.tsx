"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import type { ReactNode } from "react"

interface StepCardProps {
    number: number
    title: string
    description: string
    children?: ReactNode
    screenshotSlot?: ReactNode
    isLast?: boolean
    accent?: boolean
}

export function StepCard({
    number,
    title,
    description,
    children,
    screenshotSlot,
    isLast = false,
    accent = false,
}: StepCardProps) {
    return (
        <div className="relative flex gap-6 md:gap-10">
            {/* Timeline line + dot */}
            <div className="flex flex-col items-center">
                <div
                    className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-mono font-semibold transition-colors",
                        accent
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-border bg-secondary text-foreground"
                    )}
                >
                    {accent ? <Check className="h-5 w-5" /> : number}
                </div>
                {!isLast && (
                    <div className="w-px flex-1 bg-border" />
                )}
            </div>

            {/* Content */}
            <div className={cn("pb-12", isLast && "pb-0")}>
                <h3 className="text-lg font-semibold text-foreground tracking-tight">
                    {title}
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed max-w-xl">
                    {description}
                </p>
                {children && <div className="mt-4">{children}</div>}
                {screenshotSlot && (
                    <div className="mt-5 overflow-hidden rounded-lg border border-border bg-secondary">
                        {screenshotSlot}
                    </div>
                )}
            </div>
        </div>
    )
}
