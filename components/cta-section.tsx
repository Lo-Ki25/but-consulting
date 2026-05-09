import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CTASectionProps {
  title: string
  description?: string
  ctaText?: string
  ctaHref?: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
}

export function CTASection({
  title,
  description,
  ctaText = "Demander une démo",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
}: CTASectionProps) {
  return (
    <section className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">{title}</h2>

          {description && <p className="text-lg text-slate-300 mb-8 text-pretty">{description}</p>}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
              <Link href={ctaHref}>{ctaText}</Link>
            </Button>

            {secondaryCtaText && secondaryCtaHref && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href={secondaryCtaHref}>{secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
