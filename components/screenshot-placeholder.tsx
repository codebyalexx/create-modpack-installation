import { ImageIcon } from "lucide-react"

interface ScreenshotPlaceholderProps {
    label?: string
}

export function ScreenshotPlaceholder({ label = "Screenshot" }: ScreenshotPlaceholderProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-16 px-6 text-muted-foreground">
            <ImageIcon className="h-8 w-8 opacity-40" />
            <span className="text-xs font-mono opacity-60">{label}</span>
        </div>
    )
}
