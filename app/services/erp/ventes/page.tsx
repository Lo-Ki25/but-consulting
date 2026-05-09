import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, FileText, Users, ShoppingBag } from "lucide-react"

export const metadata = {
  title: "Module Ventes ERP | Avencio Conseil",
  description:
    "Gestion commerciale complète : devis, commandes, livraisons, facturation et programmes de fidélité avec point de vente intégré.",
}

export default function VentesPage() {
  return (
    <>
      <Hero
        subtitle="ERP / Ventes"
        title="Module Ventes"
        description="Gérez l'ensemble de votre cycle commercial avec devis, commandes, livraisons, facturation, programmes de fidélité et point de vente intégré."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Commande client & liens</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Création de commandes clients avec liens automatiques vers projets et comptes comptables. Suivi du
                  statut de livraison et facturation. Workflow d'approbation pour les remises exceptionnelles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Blanket order & commerciaux</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Gestion des contrats-cadres (blanket orders) avec livraisons échelonnées. Attribution des ventes aux
                  commerciaux et partenaires avec calcul automatique des commissions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <DollarSign className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Promotions & fidélité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Configuration de promotions (remises, offres groupées), coupons de réduction et programmes de fidélité
                  avec accumulation de points et récompenses. Application automatique lors de la vente.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShoppingBag className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Point de vente (POS)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Interface de caisse complète pour vente au comptoir avec gestion des paiements multiples, impression
                  de tickets, gestion de caisse et synchronisation en temps réel avec les stocks et la comptabilité.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Rapports ventes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Analyses des ventes par période, client, article, commercial ou région. Tableaux de bord avec
                  indicateurs clés : CA, marges, taux de conversion, panier moyen, clients actifs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Boostez vos ventes"
        description="Découvrez comment notre module ventes peut améliorer votre efficacité commerciale et la satisfaction client."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
