import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Warehouse, BarChart3, MapPin, FileCheck } from "lucide-react"

export const metadata = {
  title: "Module Inventaire ERP | Avencio Conseil",
  description:
    "Suivi en temps réel des stocks multi-entrepôts avec numéros de série, lots, contrôle qualité et valorisation automatique.",
}

export default function InventairePage() {
  return (
    <>
      <Hero
        subtitle="ERP / Inventaire"
        title="Module Inventaire"
        description="Maîtrisez vos stocks avec un suivi en temps réel multi-entrepôts, gestion des numéros de série et lots, contrôle qualité intégré et valorisation automatique."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Réception & bons de livraison</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Distinction entre GRN (Goods Receipt Note - réception fournisseur) et Delivery Note (bon de livraison
                  client). Chaque mouvement met à jour automatiquement les stocks et génère les écritures comptables
                  associées.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Warehouse className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Grand livre inventaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Suivi détaillé par entrepôt avec valorisation selon différentes méthodes (FIFO, LIFO, coût moyen
                  pondéré). Historique complet de tous les mouvements avec traçabilité des transactions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Landed cost & put-away</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Calcul du coût de revient complet incluant transport, douanes et assurances (landed cost voucher).
                  Règles de rangement automatique (put-away rules) pour optimiser l'utilisation des entrepôts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileCheck className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rapprochement de stock</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Fonction de stock reconciliation pour ajuster les quantités théoriques aux quantités physiques après
                  inventaire. Génération automatique des écritures d'ajustement avec justification des écarts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Warehouse className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Solde de clôture</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Calcul automatique du solde de clôture par entrepôt et par article à chaque fin de période. Base pour
                  les états financiers et analyse de rotation des stocks.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Pick list & tournée</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Génération de listes de prélèvement optimisées (pick lists) et organisation des tournées de livraison.
                  Création automatique des packing slips pour l'expédition.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Numéros de série & lots</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Traçabilité complète par numéro de série pour les équipements ou par lot pour les produits en vrac.
                  Suivi de l'historique complet de chaque unité ou lot (origine, mouvements, destination).
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileCheck className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Contrôle qualité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Inspection qualité à la réception et avant expédition avec critères configurables. Mise en quarantaine
                  automatique des articles non conformes et workflow d'approbation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rapports inventaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tableaux de bord et rapports : valorisation des stocks, rotation, articles à réapprovisionner, analyse
                  ABC, mouvements par période, écarts d'inventaire.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Maîtrisez vos stocks en temps réel"
        description="Découvrez comment notre module inventaire peut optimiser votre gestion des stocks et réduire vos coûts de détention."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
