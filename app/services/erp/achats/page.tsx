import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, FileText, Package, DollarSign, TrendingUp, CheckCircle2 } from "lucide-react"

export const metadata = {
  title: "Module Achats ERP | Avencio Conseil",
  description:
    "Gestion complète du cycle d'approvisionnement : demandes de matériel, RFQ, commandes fournisseurs, réceptions et factures.",
}

export default function AchatsPage() {
  return (
    <>
      <Hero
        subtitle="ERP / Achats"
        title="Module Achats"
        description="Optimisez votre cycle d'approvisionnement de bout en bout avec un module complet couvrant les demandes de matériel, appels d'offres, commandes fournisseurs et réceptions."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-6">Cycle complet des achats</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Notre module achats couvre l'ensemble du processus d'approvisionnement, de l'expression du besoin jusqu'au
              paiement fournisseur, avec intégration automatique aux modules inventaire, production et comptabilité.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Demandes de matériel (Material Requests)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Les équipes de production, maintenance ou projets créent des demandes de matériel qui déclenchent le
                  processus d'approvisionnement. Workflow d'approbation configurable selon les montants et catégories.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Création depuis ordres de fabrication ou projets</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Consolidation automatique des besoins</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Suivi du statut et historique des demandes</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShoppingCart className="h-8 w-8 text-primary mb-2" />
                <CardTitle>RFQ & devis fournisseur</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Envoi d'appels d'offres (Request for Quotation) à plusieurs fournisseurs, réception et comparaison des
                  devis pour sélectionner la meilleure offre selon vos critères (prix, délai, qualité).
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Envoi automatique par email aux fournisseurs</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Tableau comparatif des offres reçues</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Conversion directe en commande d'achat</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Commande d'achat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Création de commandes fournisseurs avec liens automatiques vers projets, ordres de fabrication et
                  comptes comptables. Suivi du statut de livraison et alertes en cas de retard.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Génération automatique depuis demandes de matériel</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Imputation analytique par projet ou centre de coût</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Workflow d'approbation multi-niveaux</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Réception (GRN) & lien comptable</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Enregistrement des réceptions de marchandises (Goods Receipt Note) avec contrôle qualité et mise à
                  jour automatique des stocks. Génération des écritures comptables de réception.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Réception partielle ou complète</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Contrôle qualité intégré</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mise à jour automatique des stocks et comptes</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Facture d'achat & paiement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Enregistrement des factures fournisseurs avec rapprochement automatique aux commandes et réceptions.
                  Gestion des paiements avec échéanciers et lettrage automatique.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Rapprochement 3-way match (commande/réception/facture)</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Gestion des acomptes et avances</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Échéancier de paiement et alertes</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Règles de tarification & rapports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Configuration de règles de tarification automatiques selon les quantités, fournisseurs et périodes.
                  Rapports d'analyse des achats pour optimiser les coûts.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Grilles tarifaires par fournisseur et article</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Analyse des écarts de prix</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>Rapports de performance fournisseurs</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Optimisez votre cycle d'approvisionnement"
        description="Découvrez comment notre module achats peut réduire vos coûts et améliorer votre efficacité opérationnelle."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
