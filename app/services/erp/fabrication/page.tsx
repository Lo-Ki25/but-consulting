import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Factory, FileText, Settings, Users } from "lucide-react"

export const metadata = {
  title: "Module Fabrication ERP | Avencio Conseil",
  description:
    "Planification de production, nomenclatures multi-niveaux, ordres de fabrication et suivi de l'avancement par poste de travail.",
}

export default function FabricationPage() {
  return (
    <>
      <Hero
        subtitle="ERP / Fabrication"
        title="Module Fabrication"
        description="Optimisez votre production avec la planification, les nomenclatures multi-niveaux, les ordres de fabrication et le suivi en temps réel par poste de travail."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <Factory className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Make-to-Order & Make-to-Stock</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Support des deux modes de production : fabrication sur commande (MTO) avec lien direct aux commandes
                  clients, et fabrication pour stock (MTS) basée sur les prévisions et niveaux de réapprovisionnement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Plan de production</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Planification de la production avec calcul automatique des besoins en matières (MRP), prise en compte
                  des capacités des postes de travail et optimisation des lancements.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Settings className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Postes de travail & routage</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Définition des postes de travail (workstations) avec capacités et coûts horaires. Création de gammes
                  de fabrication (routing) définissant la séquence d'opérations pour chaque produit.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Nomenclatures (BOM)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Gestion de nomenclatures mono et multi-niveaux avec calcul automatique des besoins en composants.
                  Support des nomenclatures alternatives et des variantes de produits.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Factory className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Ordres de fabrication & job cards</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Création d'ordres de fabrication avec génération automatique des job cards par opération. Suivi de
                  l'avancement en temps réel et déclaration de production par les opérateurs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Sous-traitance & rapports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Gestion de la sous-traitance avec envoi de matières chez le sous-traitant et réception des produits
                  finis. Rapports de production : efficacité, coûts réels vs standards, analyse des écarts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Optimisez votre production"
        description="Découvrez comment notre module fabrication peut améliorer votre efficacité et réduire vos coûts de production."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
