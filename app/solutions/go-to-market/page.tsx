import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Target, TrendingUp, Users, Zap, Globe, BarChart3 } from "lucide-react"

export const metadata = {
  title: "Stratégie Go-to-Market | Avencio Conseil",
  description:
    "Accélérez votre croissance avec une stratégie go-to-market complète intégrant fondations marketing, intelligence concurrentielle et orchestration de contenu.",
}

export default function GoToMarketPage() {
  return (
    <>
      <Hero
        subtitle="Solutions"
        title="Stratégie Go-to-Market 360°"
        description="Accélérez votre croissance avec une approche complète qui intègre fondations marketing, intelligence concurrentielle, funnels avancés et orchestration de contenu."
        ctaText="Demander une démo"
        ctaHref="/contact"
        image="/images/business-strategy-consulting.jpg"
        imageAlt="Stratégie Go-to-Market"
        dark
      />

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto mb-16">
            <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200">
              <img
                src="/images/business-strategy-meeting.jpg"
                alt="Stratégie Go-to-Market"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Notre offre go-to-market couvre l'ensemble du cycle commercial, de la structuration des opérations
              marketing jusqu'à l'optimisation continue des campagnes. Nous intégrons des cadres psychologiques éprouvés
              pour maximiser l'impact de chaque point de contact avec vos prospects.
            </p>
          </div>

          {/* Foundations & Setup */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Fondations & Mise en place</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Structure d'opérations marketing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Mise en place de processus, rôles et responsabilités clairs pour assurer l'exécution efficace de
                    votre stratégie commerciale. Définition des workflows, outils de collaboration et rituels d'équipe.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Identité de marque & personas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Construction ou raffinement de votre positionnement, voix de marque et personas détaillés. Nous
                    cartographions les motivations, objections et déclencheurs émotionnels de chaque segment cible.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Strategy & Intelligence */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Stratégie & Intelligence</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Analyses marché & concurrence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Études approfondies de votre marché, positionnement concurrentiel et opportunités de
                    différenciation. Identification des tendances émergentes et des menaces potentielles.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Objectifs revenus & risques</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Définition d'objectifs de croissance réalistes avec plans de mitigation des risques. Modélisation
                    financière et scénarios de croissance pour sécuriser vos investissements.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Cadres psychologiques</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Intégration de déclencheurs émotionnels, biais cognitifs et principes de persuasion dans votre
                    stratégie pour maximiser les taux de conversion à chaque étape.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Global Adaptation */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Globe className="h-5 w-5 text-purple-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Adaptation globale</h2>
            </div>
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Pour les entreprises opérant sur plusieurs marchés, nous adaptons votre stratégie aux spécificités
                culturelles, économiques et réglementaires de chaque région. Notre approche intègre :
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Intelligence culturelle et adaptation des messages par marché
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Analyse des dynamiques économiques et réglementaires locales
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Optimisation des canaux selon les préférences régionales
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Advanced Funnels */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-amber-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Funnels avancés</h2>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nous construisons des funnels de conversion sophistiqués adaptés à chaque persona, avec une approche en
                5 niveaux d'attention et des messages personnalisés par stade du parcours client.
              </p>
              <div className="grid md:grid-cols-5 gap-4">
                {[
                  "Inconscient",
                  "Conscient du problème",
                  "Conscient de la solution",
                  "Conscient du produit",
                  "Prêt à acheter",
                ].map((stage, index) => (
                  <div key={index} className="text-center">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <span className="font-bold text-primary">{index + 1}</span>
                    </div>
                    <p className="text-sm font-medium">{stage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content & Orchestration */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-rose-500/10 flex items-center justify-center">
                <Zap className="h-5 w-5 text-rose-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Contenus & Orchestration</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Séquences ToFu/MoFu/BoFu</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Création de séquences de contenu alignées sur le parcours d'achat, de la sensibilisation initiale
                    jusqu'à la décision finale. Chaque pièce de contenu a un objectif précis.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Multi-formats</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Production de contenu vidéo, social, email, publicités et articles de blog. Adaptation du format au
                    canal et au stade du funnel pour maximiser l'engagement.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Leviers psychologiques</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Intégration subtile de principes de persuasion tout en respectant votre voix de marque. Utilisation
                    de la preuve sociale, rareté, autorité et réciprocité de manière éthique.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-cyan-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold">Stack techno & conseil</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nous vous guidons dans le choix et l'implémentation des outils marketing adaptés à votre contexte : CRM,
              automation, analytics, attribution, A/B testing. Feuille de route d'implémentation progressive avec
              matrices comparatives pour chaque catégorie d'outil.
            </p>
          </div>

          {/* Real-time Support */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">Accompagnement en temps réel</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Au-delà de la stratégie initiale, nous restons à vos côtés pour optimiser vos campagnes en continu,
              interpréter les indicateurs de performance et pivoter rapidement si nécessaire. Revues hebdomadaires et
              accès direct à nos experts.
            </p>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Pourquoi nous choisir</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-3">Couverture 360°</h3>
              <p className="text-muted-foreground leading-relaxed">
                De la stratégie à l'exécution, nous couvrons tous les aspects de votre go-to-market sans nécessiter
                d'autres prestataires.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-3">100% contextualisé</h3>
              <p className="text-muted-foreground leading-relaxed">
                Aucune approche générique. Chaque recommandation est adaptée à votre industrie, marché et stade de
                croissance.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-3">Suivi 90 jours</h3>
              <p className="text-muted-foreground leading-relaxed">
                Accompagnement minimum de 90 jours post-lancement pour garantir l'ancrage des pratiques et l'atteinte
                des objectifs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à accélérer votre croissance ?"
        description="Discutons de votre stratégie go-to-market et identifions ensemble les leviers de croissance prioritaires."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
