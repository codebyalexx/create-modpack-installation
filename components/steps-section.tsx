import { StepCard } from "@/components/step-card"
import { ScreenshotPlaceholder } from "@/components/screenshot-placeholder"
import { Download, ExternalLink, MessageCircle, Gamepad2 } from "lucide-react"

export function StepsSection() {
    return (
        <section className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <StepCard
                number={1}
                title="Minecraft + CurseForge"
                description="Assure-toi de posseder Minecraft Java Edition. Ensuite, telecharge et installe CurseForge depuis leur site officiel."
                screenshotSlot={<ScreenshotPlaceholder label="curseforge.overwolf.com" />}
            >
                <a
                    href="https://www.curseforge.com/download/app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                    <ExternalLink className="h-4 w-4" />
                    Telecharger CurseForge
                </a>
            </StepCard>

            <StepCard
                number={2}
                title="Telecharger le modpack"
                description="Telecharge le fichier .zip du modpack (preset CurseForge) depuis le lien fourni. Garde le fichier tel quel, pas besoin de le decompresser."
                screenshotSlot={<ScreenshotPlaceholder label="fichier .zip du modpack" />}
            >
                <div className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-4 py-3 text-sm text-muted-foreground font-mono">
                    <Download className="h-4 w-4" />
                    modpack-serveur.zip
                </div>
            </StepCard>

            <StepCard
                number={3}
                title="Importer dans CurseForge"
                description="Ouvre CurseForge, va dans l'onglet Minecraft a gauche. Clique sur &laquo; Import &raquo; tout en haut, puis selectionne &laquo; Import a profile .zip &raquo; et choisis le fichier que tu viens de telecharger."
                screenshotSlot={<ScreenshotPlaceholder label="CurseForge > Minecraft > Import" />}
            >
                <div className="mt-1 space-y-2 text-sm text-muted-foreground font-mono">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-xs text-foreground border border-border">1</span>
                        <span>{'Onglet Minecraft (a gauche)'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-xs text-foreground border border-border">2</span>
                        <span>{'Cliquer sur "Import" (tout en haut)'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-xs text-foreground border border-border">3</span>
                        <span>{'Selectionner "Import a profile .zip"'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-sm bg-secondary text-xs text-foreground border border-border">4</span>
                        <span>{'Choisir le fichier .zip telecharge'}</span>
                    </div>
                </div>
            </StepCard>

            <StepCard
                number={4}
                title="Lancer et rejoindre le serveur"
                description="Le profil va s'installer automatiquement. Une fois fait, lance le jeu depuis CurseForge. Pour l'acces au serveur, envoie-moi ton pseudo en message prive et je te donnerai l'IP."
                screenshotSlot={<ScreenshotPlaceholder label="profil installe dans CurseForge" />}
            >
                <div className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-foreground">
                    <MessageCircle className="h-4 w-4 text-accent" />
                    <span>
                        {"Envoie ton pseudo en MP pour recevoir l'IP du serveur ;)"}
                    </span>
                </div>
            </StepCard>

            <StepCard
                number={5}
                title="Enjoy"
                description="C'est tout ! Tu es pret a jouer. Amuse-toi bien sur le serveur."
                isLast
                accent
            >
                <div className="inline-flex items-center gap-2 text-accent">
                    <Gamepad2 className="h-5 w-5" />
                    <span className="text-sm font-medium">Bon jeu !</span>
                </div>
            </StepCard>
        </section>
    )
}
