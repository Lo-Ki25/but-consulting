import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Award,
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  TrendingDown,
  CheckCircle2,
  Zap,
  Brain,
  Megaphone,
  Rocket,
  BarChart3,
  Shield,
  DollarSign,
  Cloud,
  Cpu,
  Network,
  Building2,
  UserCheck,
  Briefcase,
} from "lucide-react"

export const metadata = {
  title: "À propos | Blue Upgrade Technology",
  description:
    "Découvrez Blue Upgrade Technology, votre partenaire en optimisation de chaînes de valeur, gestion des risques et croissance commerciale.",
}

export default function AProposPage() {
  return (
    <>
      <Hero
        title="Blue Upgrade Technology"
        description="Optimizing Value Chains, Elevating Business"
        ctaText="Demander une démo"
        ctaHref="/contact"
        image="/images/professional-team-office.jpg"
        imageAlt="Équipe Blue Upgrade Technology"
        dark
      />

      {/* Company Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-8">Qui sommes-nous</h2>
            <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
              Blue Upgrade Technology est un fournisseur de solutions de pointe spécialisé dans l'optimisation des
              chaînes de valeur pour les entreprises. Nous exploitons des technologies avancées pour rationaliser la
              production, améliorer la gestion des risques et stimuler le marketing et les ventes.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Les défis que nous résolvons</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Les entreprises industrielles font face à des obstacles majeurs qui freinent leur croissance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-red-200 bg-white">
              <CardHeader>
                <AlertTriangle className="h-12 w-12 text-red-600 mb-4" />
                <CardTitle className="text-xl">Inefficacités</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Une surveillance et une gestion inefficaces des processus de production entraînent un gaspillage de
                  ressources et une réduction de la productivité.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-orange-200 bg-white">
              <CardHeader>
                <ShieldAlert className="h-12 w-12 text-orange-600 mb-4" />
                <CardTitle className="text-xl">Exposition aux risques</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Des stratégies inadéquates de gestion des risques exposent les entreprises à des pertes potentielles
                  et à des dommages réputationnels.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 bg-white">
              <CardHeader>
                <TrendingDown className="h-12 w-12 text-amber-600 mb-4" />
                <CardTitle className="text-xl">Ventes sous-optimales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Des stratégies de marketing et de vente inefficaces entraînent des opportunités manquées et des pertes
                  de revenus.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Overview */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Notre approche solution</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Des solutions complètes pour transformer vos opérations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-blue-200 bg-white hover:shadow-xl transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle className="text-xl">Optimisation de la chaîne de valeur</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Nos solutions surveillent et optimisent les processus de production, garantissant efficacité et
                  productivité maximales.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-teal-200 bg-white hover:shadow-xl transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-teal-600 mb-4" />
                <CardTitle className="text-xl">Gestion des risques</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Surveillance et gestion des risques en temps réel, minimisant les pertes potentielles et les dommages
                  réputationnels.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-cyan-200 bg-white hover:shadow-xl transition-shadow">
              <CardHeader>
                <Rocket className="h-12 w-12 text-cyan-600 mb-4" />
                <CardTitle className="text-xl">Boost marketing & ventes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Stratégies basées sur les données qui améliorent les efforts marketing et stimulent la croissance des
                  ventes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Fonctionnalités clés</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Technologies avancées pour des résultats mesurables
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-primary mb-3 mx-auto" />
                <CardTitle className="text-lg">Surveillance en temps réel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Analyses avancées et intégration IoT pour une surveillance en temps réel des processus de production.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Brain className="h-10 w-10 text-primary mb-3 mx-auto" />
                <CardTitle className="text-lg">Analyses prédictives</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  IA identifiant les risques et opportunités potentiels pour une prise de décision proactive.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Megaphone className="h-10 w-10 text-primary mb-3 mx-auto" />
                <CardTitle className="text-lg">Marketing personnalisé</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Stratégies marketing basées sur les données, adaptées à vos besoins et à votre audience cible.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <UserCheck className="h-10 w-10 text-primary mb-3 mx-auto" />
                <CardTitle className="text-lg">Activation des ventes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Outils de vente alimentés par l'IA et formation pour améliorer les performances et les taux de
                  conversion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Bénéfices mesurables</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Des résultats concrets pour votre entreprise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 items-center justify-center mb-6">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Efficacité accrue</h3>
              <p className="text-muted-foreground leading-relaxed">
                Processus de production optimisés réduisant le gaspillage et améliorant la productivité.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Risques atténués</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stratégies efficaces de gestion des risques minimisant les pertes et dommages potentiels.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 items-center justify-center mb-6">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Ventes améliorées</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stratégies marketing et ventes basées sur les données stimulant la croissance des revenus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Technologie & Innovation</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">Solutions de pointe pour l'industrie 4.0</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="inline-flex h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/30 items-center justify-center mb-6">
                <Cpu className="h-10 w-10 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">IA & Machine Learning</h3>
              <p className="text-slate-300 leading-relaxed">
                Nos solutions exploitent l'IA et le machine learning pour analyser les données et générer des insights
                business.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex h-20 w-20 rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-2 border-teal-400/30 items-center justify-center mb-6">
                <Network className="h-10 w-10 text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Intégration IoT</h3>
              <p className="text-slate-300 leading-relaxed">
                Surveillance en temps réel et collecte de données via l'intégration de capteurs IoT industriels.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-400/30 items-center justify-center mb-6">
                <Cloud className="h-10 w-10 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cloud-based</h3>
              <p className="text-slate-300 leading-relaxed">
                Solutions cloud évolutives et sécurisées pour un déploiement flexible et une accessibilité mondiale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Études de cas</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Résultats prouvés avec nos clients</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">XYZ Corporation</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Fabricant industriel ayant transformé ses opérations de production grâce à nos solutions
                  d'optimisation.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-3xl font-bold text-green-600 mb-1">+25%</div>
                    <div className="text-sm text-muted-foreground">Efficacité production</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-1">-15%</div>
                    <div className="text-sm text-muted-foreground">Réduction coûts</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl">ABC Inc.</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Entreprise B2B ayant révolutionné sa stratégie commerciale avec nos solutions marketing basées sur les
                  données.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-xl">
                    <div className="text-3xl font-bold text-purple-600 mb-1">+30%</div>
                    <div className="text-sm text-muted-foreground">Taux conversion</div>
                  </div>
                  <div className="text-center p-4 bg-teal-50 rounded-xl">
                    <div className="text-3xl font-bold text-teal-600 mb-1">+45%</div>
                    <div className="text-sm text-muted-foreground">Croissance revenus</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Notre équipe</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Professionnels expérimentés avec une expertise en IA, IoT, marketing et ventes
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle>Fondateurs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Entrepreneurs visionnaires avec 15+ ans d'expérience en transformation industrielle
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle>Conseillers</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Experts de l'industrie et leaders technologiques guidant notre stratégie
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 mx-auto mb-4 flex items-center justify-center">
                    <Briefcase className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle>Équipe</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Spécialistes en IA, IoT, marketing digital et optimisation industrielle
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Modèle d'affaires</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Revenus récurrents et services à valeur ajoutée
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Modèle par abonnement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Revenus récurrents via des modèles d'abonnement mensuels ou annuels adaptés à la taille de votre
                  entreprise.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Accès complet à la plateforme</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mises à jour continues</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Support technique inclus</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 flex items-center justify-center mb-4">
                  <Briefcase className="h-8 w-8 text-teal-600" />
                </div>
                <CardTitle className="text-xl">Services de conseil</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Flux de revenus additionnels via des services de conseil et d'implémentation personnalisés.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Implémentation sur mesure</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Formation des équipes</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Optimisation continue</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Financial Projections */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Projections financières</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">Croissance ambitieuse et durable</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-400" />
                Croissance des revenus
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                  <span className="text-slate-300">Année 1</span>
                  <span className="text-2xl font-bold text-blue-400">$1M</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                  <span className="text-slate-300">Année 2</span>
                  <span className="text-2xl font-bold text-teal-400">$3M</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Année 3</span>
                  <span className="text-2xl font-bold text-emerald-400">$5M</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="h-8 w-8 text-purple-400" />
                Acquisition clients
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                  <span className="text-slate-300">Année 1</span>
                  <span className="text-2xl font-bold text-purple-400">10 clients</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-white/20">
                  <span className="text-slate-300">Année 2</span>
                  <span className="text-2xl font-bold text-pink-400">30 clients</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Année 3</span>
                  <span className="text-2xl font-bold text-rose-400">50 clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Funding Request */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Demande de financement</h2>
              <p className="text-lg text-muted-foreground">Investissement pour accélérer notre croissance</p>
            </div>

            <Card className="border-2 border-primary/30">
              <CardHeader className="text-center pb-6">
                <div className="inline-flex h-20 w-20 rounded-full bg-gradient-to-br from-primary to-accent items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-10 w-10 text-primary-foreground" />
                </div>
                <CardTitle className="text-4xl md:text-5xl font-bold mb-2">$2 Million</CardTitle>
                <p className="text-muted-foreground">Financement de série A</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg mb-3">Utilisation des fonds</h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground">
                          Développement de solutions et amélioration de la plateforme
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground">Expansion de l'équipe marketing et ventes</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground">Recrutement de talents techniques et commerciaux</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-6 border-t">
                    <h4 className="font-bold text-lg mb-3">Résultats attendus</h4>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600 mb-1">3x</div>
                        <div className="text-sm text-muted-foreground">Croissance accélérée</div>
                      </div>
                      <div className="text-center p-4 bg-teal-50 rounded-xl">
                        <div className="text-2xl font-bold text-teal-600 mb-1">50+</div>
                        <div className="text-sm text-muted-foreground">Nouveaux clients</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600 mb-1">5x</div>
                        <div className="text-sm text-muted-foreground">Expansion équipe</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CTASection
        title="Blue Upgrade Technology : Votre partenaire en optimisation"
        description="Rejoignez-nous pour élever votre entreprise ensemble. Discutons de la façon dont nous pouvons transformer vos opérations et stimuler votre croissance."
        ctaText="Demander une démo"
        ctaHref="/contact"
        secondaryCtaText="Télécharger notre présentation"
        secondaryCtaHref="/contact"
      />
    </>
  )
}
