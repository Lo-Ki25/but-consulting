import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Gauge, TrendingUp, Users, Clock, Target, ExternalLink } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata = {
  title: "Amélioration Continue & OEE | Avencio Conseil",
  description:
    "Optimisez votre chaîne de production avec notre approche d'amélioration continue basée sur l'OEE (Disponibilité, Performance, Qualité).",
}

export default function OEEPage() {
  return (
    <>
      <Hero
        subtitle="Solutions"
        title="Amélioration Continue & Optimisation OEE"
        description="Maximisez le rendement de votre chaîne de production avec une démarche structurée d'amélioration continue basée sur l'OEE (Overall Equipment Effectiveness)."
        ctaText="Demander une démo"
        ctaHref="/contact"
        image="/images/oee-dashboard-production.png"
        imageAlt="Dashboard OEE en temps réel"
        dark
      />

      {/* What We Do */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Ce que nous faisons</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Nous accompagnons les entreprises manufacturières dans l'optimisation de leurs opérations de production en
              identifiant et éliminant les sources de pertes. Notre approche combine audit terrain, définition
              d'indicateurs et formation des équipes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Audit terrain & cartographie</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Observation directe des flux de production, identification des goulots d'étranglement et cartographie
                  complète de la chaîne de valeur (VSM).
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Gauge className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Définition d'indicateurs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Mise en place du cadre OEE (Disponibilité × Performance × Qualité) et définition des KPI opérationnels
                  adaptés à votre contexte.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Pareto des pertes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Analyse quantitative des sources de pertes (pannes, micro-arrêts, ralentissements, défauts) pour
                  prioriser les actions d'amélioration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Clock className="h-8 w-8 text-primary mb-2" />
                <CardTitle>SMED & TPM</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Réduction des temps de changement de série (SMED) et mise en place de la maintenance productive totale
                  pour minimiser les arrêts non planifiés.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Standard work</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Documentation et standardisation des meilleures pratiques pour assurer la reproductibilité et
                  faciliter la formation des nouveaux opérateurs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Formation équipes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Transfert de compétences aux équipes de production et maintenance pour pérenniser la démarche
                  d'amélioration continue.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* OEE Dashboard Screenshots Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Tableaux de bord OEE en temps réel</h2>
            <p className="text-lg leading-relaxed text-slate-300">
              Visualisez vos indicateurs de performance en temps réel avec nos dashboards intuitifs et actionnables.
            </p>
          </div>

          <div className="space-y-8 max-w-6xl mx-auto">
            <div className="rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl">
              <img
                src="/images/oee-dashboard-production.png"
                alt="Dashboard OEE - Vue de production quotidienne"
                className="w-full h-auto"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border-2 border-slate-700 shadow-xl">
                <img
                  src="/images/oee-dashboard-overview.png"
                  alt="Dashboard OEE - Vue d'ensemble PRODEX"
                  className="w-full h-auto"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border-2 border-slate-700 shadow-xl">
                <img
                  src="/images/oee-dashboard-machine-config.png"
                  alt="Dashboard OEE - Configuration machines"
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="text-center mt-8">
              <Button asChild size="lg" variant="secondary">
                <a href="https://xornyv3-project-oee-t699.bolt.host" target="_blank" rel="noopener noreferrer">
                  Essayer la démo interactive
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* OEE in Practice */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">OEE en pratique</h2>

          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-sm border-2">
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold mb-2">Formule OEE</h3>
                <div className="text-3xl font-serif font-bold text-primary">
                  OEE = Disponibilité × Performance × Qualité
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-600 mb-2">85%</div>
                  <p className="text-sm font-medium mb-1">Disponibilité</p>
                  <p className="text-xs text-muted-foreground">Temps de fonctionnement réel / Temps planifié</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">92%</div>
                  <p className="text-sm font-medium mb-1">Performance</p>
                  <p className="text-xs text-muted-foreground">Cadence réelle / Cadence théorique</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-600 mb-2">96%</div>
                  <p className="text-sm font-medium mb-1">Qualité</p>
                  <p className="text-xs text-muted-foreground">Pièces bonnes / Pièces produites</p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground mb-2">OEE global</p>
                <div className="text-5xl font-bold text-primary">75%</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl font-bold mb-4">Tableaux de bord temps réel</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Mise en place de systèmes de visualisation en temps réel des indicateurs OEE par ligne de production,
                avec alerting automatique en cas de dérive. Les opérateurs et superviseurs ont une visibilité immédiate
                sur la performance.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Rituels d'amélioration</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Instauration de rituels quotidiens et hebdomadaires (daily stand-ups, revues de performance) pour
                analyser les écarts, identifier les causes racines et définir les actions correctives selon la
                méthodologie PDCA (Plan-Do-Check-Act).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Case Study */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-8">Étude de cas / Démo</h2>

            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-xl">Voir la démo OEE interactive</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Explorez notre application de démonstration qui illustre le suivi en temps réel des indicateurs OEE,
                  l'analyse des pertes et les tableaux de bord opérationnels. Cette démo montre concrètement comment nos
                  solutions transforment la gestion de production.
                </p>
                <Button asChild size="lg" className="w-full">
                  <a href="https://xornyv3-project-oee-t699.bolt.host" target="_blank" rel="noopener noreferrer">
                    Accéder à la démo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Expected Results */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Résultats attendus</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">-30%</div>
              <p className="font-medium mb-1">Arrêts non planifiés</p>
              <p className="text-sm text-muted-foreground">Réduction significative des pannes et micro-arrêts</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">+15%</div>
              <p className="font-medium mb-1">TRS moyen</p>
              <p className="text-sm text-muted-foreground">Amélioration du taux de rendement synthétique</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">-20%</div>
              <p className="font-medium mb-1">Coûts de production</p>
              <p className="text-sm text-muted-foreground">Optimisation des ressources et réduction du gaspillage</p>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">+25%</div>
              <p className="font-medium mb-1">Qualité produits</p>
              <p className="text-sm text-muted-foreground">Diminution des défauts et des rebuts</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Questions fréquentes</h2>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Combien de temps dure un projet d'optimisation OEE ?</AccordionTrigger>
                <AccordionContent>
                  Un projet typique s'étend sur 3 à 6 mois, incluant la phase de diagnostic (2-4 semaines), la mise en
                  place des indicateurs et tableaux de bord (4-6 semaines), et l'accompagnement à l'amélioration
                  continue (2-4 mois). La durée varie selon la complexité de vos opérations.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>Quels sont les prérequis pour démarrer ?</AccordionTrigger>
                <AccordionContent>
                  Aucun prérequis technique majeur. Nous travaillons avec vos systèmes existants et pouvons démarrer
                  avec une collecte manuelle de données si nécessaire. L'engagement de la direction et la disponibilité
                  des équipes terrain sont les facteurs clés de succès.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Comment mesurez-vous le ROI de la démarche ?</AccordionTrigger>
                <AccordionContent>
                  Nous établissons une baseline avant intervention et suivons l'évolution des indicateurs clés : OEE,
                  coûts de production, taux de rebut, délais de livraison. Le ROI est généralement positif dès 6-12 mois
                  grâce à la réduction des pertes et l'augmentation de la capacité de production.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Travaillez-vous avec tous les types d'industries ?</AccordionTrigger>
                <AccordionContent>
                  Oui, notre méthodologie s'applique à tout environnement de production : agroalimentaire, automobile,
                  pharmaceutique, électronique, etc. Nous adaptons les outils et indicateurs aux spécificités de votre
                  secteur et de vos processus.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à optimiser votre production ?"
        description="Discutons de vos enjeux opérationnels et identifions ensemble les leviers d'amélioration prioritaires."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
