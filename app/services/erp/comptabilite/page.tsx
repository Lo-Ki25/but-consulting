import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, FileText, TrendingUp, DollarSign } from "lucide-react"

export const metadata = {
  title: "Module Comptabilité ERP | Avencio Conseil",
  description:
    "Comptabilité générale, analytique et budgétaire avec multi-devises, multi-sociétés et états financiers automatisés.",
}

export default function ComptabilitePage() {
  return (
    <>
      <Hero
        subtitle="ERP / Comptabilité"
        title="Module Comptabilité"
        description="Gérez votre comptabilité générale, analytique et budgétaire avec support multi-devises, multi-sociétés et génération automatique des états financiers."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Écritures journales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gestion de tous types d'écritures : ventes, achats, banque, caisse, OD. Génération automatique depuis
                  les modules opérationnels avec validation et clôture de périodes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Soldes d'ouverture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Import des soldes d'ouverture pour clients, fournisseurs, actionnaires, comptes de caisse et banque
                  lors de la mise en place du système.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Acomptes & avances</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gestion des acomptes clients et avances fournisseurs avec imputation automatique lors de la
                  facturation finale et lettrage des comptes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Âges des balances</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Rapports d'ancienneté des créances clients (AR aging) et dettes fournisseurs (AP aging) pour piloter
                  le BFR et relancer les impayés.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Budgets & écarts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Définition de budgets par compte et centre de coût. Suivi des réalisations vs budgets avec analyse des
                  écarts et alertes de dépassement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Produits/charges constatés d'avance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gestion des deferred revenue et deferred expenses pour respecter le principe de rattachement des
                  charges et produits aux exercices.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Multi-devises & inter-co</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Support de transactions multi-devises avec réévaluation automatique. Gestion des transactions
                  inter-compagnies avec éliminations pour consolidation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rapprochement bancaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Rapprochement automatique des relevés bancaires avec les écritures comptables. Identification des
                  écarts et régularisations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>TVA & fiscalité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Calcul automatique de la TVA avec support de multiples taux et régimes. Génération des déclarations
                  fiscales selon les localisations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Abonnements & clôture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gestion des revenus récurrents (subscriptions) avec reconnaissance automatique. Processus de clôture
                  d'exercice guidé avec contrôles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-8 w-8 text-primary mb-2" />
                <CardTitle>États financiers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Génération automatique du compte de résultat, bilan, tableau de flux de trésorerie et états consolidés
                  multi-sociétés.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rapports comptables</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Grand livre, balance générale, journaux, balances auxiliaires, rapports analytiques et tableaux de
                  bord financiers personnalisables.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Automatisez votre comptabilité"
        description="Découvrez comment notre module comptabilité peut simplifier votre gestion financière et améliorer votre reporting."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
