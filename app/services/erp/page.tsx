import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Database, ShoppingCart, Package, Factory, DollarSign, Building2, ArrowRight } from "lucide-react"

export const metadata = {
  title: "Services ERP | Avencio Conseil",
  description:
    "Implémentation complète de systèmes ERP pour unifier vos opérations : achats, inventaire, fabrication, ventes, comptabilité et immobilisations.",
}

export default function ERPOverviewPage() {
  return (
    <>
      <Hero
        subtitle="Services"
        title="Implémentation ERP de bout en bout"
        description="Unifiez vos opérations avec un système ERP complet couvrant achats, inventaire, fabrication, ventes, comptabilité et gestion d'actifs. De la conception à la formation, nous vous accompagnons à chaque étape."
        ctaText="Demander une démo"
        ctaHref="/contact"
        image="/erp-dashboard-business-analytics.jpg"
        imageAlt="Tableau de bord ERP avec analytics d'entreprise"
      />

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Notre approche d'implémentation ERP couvre l'ensemble du cycle : cadrage des besoins, paramétrage du
              système, migration des données, formation des utilisateurs et support post-déploiement. Nous assurons une
              transition fluide et un transfert de compétences complet à vos équipes.
            </p>
          </div>

          {/* Client Journey */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">
              Parcours d'un dossier client
            </h2>

            <div className="max-w-5xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

                <div className="space-y-8">
                  {[
                    {
                      step: "1",
                      title: "Création du dossier",
                      description:
                        "Enregistrement du client dans le système avec informations de contact, conditions commerciales et paramètres de facturation.",
                    },
                    {
                      step: "2",
                      title: "Devis",
                      description:
                        "Élaboration d'une proposition commerciale détaillée avec articles, quantités, prix et conditions de paiement.",
                    },
                    {
                      step: "3",
                      title: "Commande client",
                      description:
                        "Conversion du devis en commande ferme, déclenchement du processus de production ou d'approvisionnement.",
                    },
                    {
                      step: "4",
                      title: "Achat & réception",
                      description:
                        "Génération automatique des commandes fournisseurs, réception des matières premières et mise à jour des stocks.",
                    },
                    {
                      step: "5",
                      title: "Production",
                      description:
                        "Lancement des ordres de fabrication, suivi de l'avancement et consommation des matières selon les nomenclatures.",
                    },
                    {
                      step: "6",
                      title: "Livraison",
                      description:
                        "Préparation des expéditions, génération des bons de livraison et mise à jour automatique des stocks produits finis.",
                    },
                    {
                      step: "7",
                      title: "Facturation",
                      description:
                        "Émission de la facture client avec génération automatique des écritures comptables et suivi des paiements.",
                    },
                    {
                      step: "8",
                      title: "Lettrage",
                      description:
                        "Rapprochement des paiements reçus avec les factures émises et mise à jour du solde client en temps réel.",
                    },
                  ].map((item, index) => (
                    <div key={index} className="relative flex gap-6 items-start">
                      <div className="flex-shrink-0 z-10">
                        <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                          {item.step}
                        </div>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ERP Modules */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-4">Modules ERP</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Explorez nos modules ERP complets pour gérer l'ensemble de vos opérations commerciales et financières.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Achats */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                  <ShoppingCart className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Achats</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Gestion complète du cycle d'approvisionnement : demandes de matériel, appels d'offres, commandes
                  fournisseurs, réceptions et factures.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/achats">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Inventaire */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Inventaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Suivi en temps réel des stocks multi-entrepôts avec numéros de série, lots, contrôle qualité et
                  valorisation automatique.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/inventaire">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Fabrication */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                  <Factory className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Fabrication</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Planification de production, nomenclatures multi-niveaux, ordres de fabrication et suivi de
                  l'avancement par poste de travail.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/fabrication">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Ventes */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="text-xl">Ventes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Gestion commerciale complète : devis, commandes, livraisons, facturation et programmes de fidélité
                  avec point de vente intégré.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/ventes">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Comptabilité */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-4">
                  <Database className="h-6 w-6 text-rose-600" />
                </div>
                <CardTitle className="text-xl">Comptabilité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Comptabilité générale, analytique et budgétaire avec multi-devises, multi-sociétés et états financiers
                  automatisés.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/comptabilite">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Immobilisations */}
            <Card className="border-2 hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-4">
                  <Building2 className="h-6 w-6 text-cyan-600" />
                </div>
                <CardTitle className="text-xl">Immobilisations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Gestion du patrimoine immobilisé : acquisition, amortissements multi-méthodes, maintenance et cessions
                  d'actifs.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/services/erp/immobilisations">
                    En savoir plus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Approach */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">
            Notre approche d'implémentation
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="inline-flex h-16 w-16 rounded-full bg-primary/10 items-center justify-center mb-6">
                <span className="text-3xl font-serif font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Cadrage & paramétrage</h3>
              <p className="text-muted-foreground leading-relaxed">
                Analyse de vos processus métier, configuration du système selon vos besoins et création du plan
                comptable adapté.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 rounded-full bg-primary/10 items-center justify-center mb-6">
                <span className="text-3xl font-serif font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Migration & formation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Import des données historiques, formation complète des utilisateurs et documentation des procédures
                opérationnelles.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 rounded-full bg-primary/10 items-center justify-center mb-6">
                <span className="text-3xl font-serif font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Support continu</h3>
              <p className="text-muted-foreground leading-relaxed">
                Assistance technique, optimisation des workflows et accompagnement dans l'évolution de vos besoins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prêt à unifier vos opérations ?"
        description="Discutons de vos besoins ERP et explorons comment notre solution peut transformer votre gestion d'entreprise."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
