import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, FileText, TrendingDown, Settings } from "lucide-react"

export const metadata = {
  title: "Module Immobilisations ERP | Avencio Conseil",
  description:
    "Gestion du patrimoine immobilisé : acquisition, amortissements multi-méthodes, maintenance et cessions d'actifs.",
}

export default function ImmobilisationsPage() {
  return (
    <>
      <Hero
        subtitle="ERP / Immobilisations"
        title="Module Immobilisations"
        description="Gérez votre patrimoine d'actifs immobilisés avec suivi des acquisitions, amortissements multi-méthodes, maintenance et cessions."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <Building2 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Création & mouvements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Enregistrement des immobilisations avec localisation, catégorie et responsable. Suivi des mouvements
                  (transferts, mises hors service) et historique complet de chaque actif.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Registre des immobilisations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Registre légal des immobilisations conforme aux normes comptables avec toutes les informations
                  requises : date d'acquisition, valeur brute, amortissements cumulés, valeur nette.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Settings className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Mise en service & actifs composites</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Capitalisation des actifs en cours de construction. Gestion des actifs composites avec composants
                  ayant des durées d'amortissement différentes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Settings className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Réparation & ajustement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Distinction entre dépenses de maintenance (charges) et améliorations capitalisables. Ajustement de
                  valeur en cas de dépréciation ou réévaluation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingDown className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Méthodes d'amortissement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Support de multiples méthodes : linéaire, dégressif, unités de production. Gestion de livres
                  comptables multiples (fiscal, IFRS) avec échéanciers d'amortissement automatiques.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Charges & cessions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Calcul automatique des charges d'amortissement périodiques. Gestion des cessions avec calcul de
                  plus/moins-values et conversion d'actifs immobilisés en actifs courants.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <CTASection
        title="Maîtrisez votre patrimoine d'actifs"
        description="Découvrez comment notre module immobilisations peut simplifier la gestion de vos actifs et assurer la conformité comptable."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
