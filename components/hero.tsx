import { Button } from "@/components/ui/button"
import Link from "next/link"

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  ctaText?: string
  ctaHref?: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
  image?: string
  imageAlt?: string
  dark?: boolean
}

export function Hero({
  title,
  subtitle,
  description,
  ctaText = "Demander une démo",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  image,
  imageAlt = "",
  dark = false,
}: HeroProps) {
  const backgroundImage = image || "/images/hero-default-industrial.jpg"

  return (
    <section className={`relative overflow-hidden ${dark ? "bg-slate-900 text-white" : "bg-background"}`}>
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={backgroundImage || "/placeholder.svg"}
          alt={imageAlt || "Industrial background"}
          className="w-full h-full object-cover opacity-20 scale-105 animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/90 to-blue-950/95" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-900/10 to-teal-900/20" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
        {/* Animated gradient orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-28 md:py-36 lg:py-44 relative z-10">
        <div className="max-w-4xl animate-fade-in-up">
          {subtitle && <p className="text-sm font-semibold text-accent mb-6 uppercase tracking-widest">{subtitle}</p>}

          <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold mb-8 text-balance leading-tight text-white">
            {title}
          </h1>

          {description && (
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-10 leading-relaxed text-pretty max-w-3xl">
              {description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="text-base shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <Link href={ctaHref}>{ctaText}</Link>
            </Button>

            {secondaryCtaText && secondaryCtaHref && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base border-2 hover:bg-accent/10 transition-all hover:scale-105 bg-transparent"
              >
                <Link href={secondaryCtaHref}>{secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent" />
    </section>
  )
}
