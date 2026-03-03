import { Pickaxe } from "lucide-react"

export function Hero() {
    return (
        <header className="relative border-b border-border">
            <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
                <div className="flex items-center gap-3 text-muted-foreground text-sm font-mono mb-6">
                    <Pickaxe className="h-4 w-4" />
                    <span>guide / modpack</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-balance">
                    Installer le Modpack
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-xl">
                    {"Suis ces 5 etapes pour installer le modpack via CurseForge et rejoindre le serveur. C'est rapide, promis."}
                </p>
                <div className="mt-8 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">
                        5 etapes
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">
                        ~10 min
                    </span>
                </div>
            </div>
        </header>
    )
}
