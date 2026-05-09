import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TrendingUp, Gauge, Shield, Database, CheckCircle2, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Transformez vos opérations industrielles en avantage concurrentiel"
        description="Conseil stratégique et technologique pour optimiser votre go-to-market, votre chaîne de production, et vos systèmes de gestion d'entreprise."
        ctaText="Demander une démo"
        ctaHref="/contact"
        secondaryCtaText="Découvrir nos solutions"
        secondaryCtaHref="#solutions"
        image="/industrial-factory-production-line-modern.jpg"
        imageAlt="Ligne de production industrielle moderne"
        dark
      />

      {/* Nos Offres */}
      <section id="solutions" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Nos offres <span className="gradient-text">principales</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Des solutions complètes pour chaque étape de votre transformation industrielle et commerciale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Go-to-Market */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-3">Stratégie Go-to-Market</CardTitle>
                <CardDescription className="text-base md:text-lg leading-relaxed">
                  Accélérez votre croissance avec une stratégie commerciale complète et contextualisée
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Fondations marketing et identité de marque</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Analyses marché et intelligence concurrentielle</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Funnels avancés et orchestration de contenu</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Stack technologique et accompagnement continu</span>
                  </li>
                </ul>
                <Button asChild className="w-full group/btn">
                  <Link href="/solutions/go-to-market" className="flex items-center justify-center gap-2">
                    En savoir plus
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* OEE */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Gauge className="h-7 w-7 text-emerald-600" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-3">Amélioration Continue & OEE</CardTitle>
                <CardDescription className="text-base md:text-lg leading-relaxed">
                  Optimisez votre chaîne de production et maximisez votre taux de rendement synthétique
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Audit terrain et cartographie des flux</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Indicateurs OEE et tableaux de bord temps réel</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Méthodologies SMED, TPM et standard work</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Formation équipes et rituels PDCA</span>
                  </li>
                </ul>
                <Button asChild className="w-full group/btn">
                  <Link href="/solutions/amelioration-continue-oee" className="flex items-center justify-center gap-2">
                    En savoir plus
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Pollution Monitoring */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-7 w-7 text-amber-600" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-3">Surveillance de Pollution</CardTitle>
                <CardDescription className="text-base md:text-lg leading-relaxed">
                  Gestion proactive des risques environnementaux pour sites industriels et portuaires
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Capteurs et télémétrie en temps réel</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Modèles de risque et cartes de chaleur</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Alertes et plans d'urgence automatisés</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Conformité réglementaire et rapports</span>
                  </li>
                </ul>
                <Button asChild className="w-full group/btn">
                  <Link href="/solutions/pollution-monitoring" className="flex items-center justify-center gap-2">
                    En savoir plus
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* ERP */}
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Database className="h-7 w-7 text-purple-600" />
                </div>
                <CardTitle className="text-2xl md:text-3xl mb-3">Services ERP</CardTitle>
                <CardDescription className="text-base md:text-lg leading-relaxed">
                  Implémentation complète de systèmes ERP pour unifier vos opérations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Achats, inventaire et fabrication</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Ventes, comptabilité et immobilisations</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Migration de données et formation</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm md:text-base">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>Support continu et optimisation</span>
                  </li>
                </ul>
                <Button asChild className="w-full group/btn">
                  <Link href="/services/erp" className="flex items-center justify-center gap-2">
                    En savoir plus
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology - 3 Pillars */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Notre méthode <span className="gradient-text">éprouvée</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Une approche structurée en trois piliers pour garantir des résultats mesurables et durables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="inline-flex h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent items-center justify-center mb-8 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-4xl font-serif font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Diagnostic</h3>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Analyse approfondie de vos processus, systèmes et enjeux stratégiques pour identifier les opportunités
                d'amélioration prioritaires.
              </p>
            </div>

            <div className="text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="inline-flex h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent items-center justify-center mb-8 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-4xl font-serif font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Feuille de route</h3>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Élaboration d'un plan d'action détaillé avec jalons, indicateurs de succès et allocation des ressources
                nécessaires.
              </p>
            </div>

            <div className="text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="inline-flex h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent items-center justify-center mb-8 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-4xl font-serif font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Exécution</h3>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                Mise en œuvre accompagnée avec formation des équipes, suivi des KPI et ajustements continus pour
                maximiser l'impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Served */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Secteurs d'activité</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous accompagnons des entreprises dans des secteurs industriels variés.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center group">
              <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img
                  src="/images/sector-manufacturing.jpg"
                  alt="Secteur manufacturier"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-sm md:text-base font-medium text-slate-700">Manufacturier</span>
            </div>

            <div className="text-center group">
              <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img
                  src="/images/sector-food.jpg"
                  alt="Secteur agroalimentaire"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-sm md:text-base font-medium text-slate-700">Agroalimentaire</span>
            </div>

            <div className="text-center group">
              <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img
                  src="/images/sector-logistics.jpg"
                  alt="Secteur logistique"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-sm md:text-base font-medium text-slate-700">Logistique</span>
            </div>

            <div className="text-center group">
              <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                <img
                  src="/images/sector-chemical.jpg"
                  alt="Secteur chimique"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-sm md:text-base font-medium text-slate-700">Chimie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Steps */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Comment nous <span className="gradient-text">collaborons</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Un processus transparent et structuré pour assurer votre succès à chaque étape.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative space-y-12">
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden md:block" />

              {/* Step 1 */}
              <div className="flex gap-8 items-start relative">
                <div className="flex-shrink-0 relative z-10">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg">
                    1
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-3">Découverte</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Rencontre initiale pour comprendre vos objectifs, contraintes et contexte opérationnel. Nous
                    identifions ensemble les priorités et définissons le périmètre d'intervention.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-8 items-start relative">
                <div className="flex-shrink-0 relative z-10">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg">
                    2
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-3">Preuve de concept (POC)</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Mise en place d'un projet pilote sur un périmètre restreint pour valider l'approche, mesurer les
                    premiers résultats et ajuster la méthodologie si nécessaire.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-8 items-start relative">
                <div className="flex-shrink-0 relative z-10">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg">
                    3
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-3">Déploiement</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Extension de la solution à l'ensemble de l'organisation avec formation des équipes, documentation
                    complète et transfert de compétences progressif.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-8 items-start relative">
                <div className="flex-shrink-0 relative z-10">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg">
                    4
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-3">Amélioration continue</h3>
                  <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                    Suivi régulier des indicateurs, optimisation des processus et accompagnement sur 90 jours minimum
                    pour garantir l'ancrage des changements et la pérennité des résultats.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Prêt à transformer vos opérations ?"
        description="Discutons de vos enjeux et explorons ensemble comment nos solutions peuvent accélérer votre croissance."
        ctaText="Demander une démo"
        ctaHref="/contact"
        secondaryCtaText="Voir nos études de cas"
        secondaryCtaHref="/a-propos"
      />
    </>
  )
}
