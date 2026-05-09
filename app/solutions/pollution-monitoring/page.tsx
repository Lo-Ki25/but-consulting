import { Hero } from "@/components/hero"
import { CTASection } from "@/components/cta-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, AlertTriangle, FileText, TrendingDown, MapPin, Bell } from "lucide-react"

export const metadata = {
  title: "Surveillance de Pollution | Avencio Conseil",
  description:
    "Solution de gestion proactive des risques environnementaux pour sites industriels, portuaires et entrepôts logistiques.",
}

export default function PollutionMonitoringPage() {
  return (
    <>
      <Hero
        subtitle="Solutions"
        title="Surveillance de Pollution & Gestion des Risques"
        description="Protégez vos opérations et votre réputation avec une solution complète de surveillance environnementale et de gestion proactive des risques de pollution."
        ctaText="Demander une démo"
        ctaHref="/contact"
        image="/pollution-monitoring-sensors-industrial.jpg"
        imageAlt="Capteurs de surveillance de pollution industrielle"
      />

      {/* Target Audiences */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Publics cibles</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Notre solution s'adresse aux industriels, assureurs, ONG environnementales et collectivités territoriales
              soucieux de gérer proactivement les risques de pollution dans les zones industrielles, portuaires et
              logistiques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Industriels</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Conformité réglementaire et prévention des incidents environnementaux
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Assurances</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Évaluation précise des risques et réduction des sinistres environnementaux
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">ONG</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Surveillance indépendante et données objectives pour le plaidoyer
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Collectivités</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Protection des populations et gestion des zones à risque
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Notre approche</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <MapPin className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Capteurs & télémétrie</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Déploiement de réseaux de capteurs IoT pour mesurer en temps réel la qualité de l'air, de l'eau et des
                  sols. Transmission automatique des données vers notre plateforme d'analyse.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <AlertTriangle className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Modèles de risque</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Algorithmes prédictifs qui analysent les données historiques et en temps réel pour anticiper les
                  risques de dépassement de seuils et identifier les zones critiques.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <MapPin className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Cartes de chaleur</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Visualisation géospatiale des niveaux de pollution avec gradients de couleur pour identifier
                  rapidement les zones à risque et suivre l'évolution dans le temps.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Seuils réglementaires</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Configuration de seuils d'alerte basés sur les normes locales et internationales. Suivi automatique de
                  la conformité avec génération de rapports pour les autorités.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Bell className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Système d'alertes multi-canaux (SMS, email, dashboard) en cas de dépassement de seuils ou de détection
                  d'anomalies. Escalade automatique selon la gravité.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Plans d'urgence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Protocoles d'intervention prédéfinis qui se déclenchent automatiquement en cas d'incident. Gestion de
                  crise avec coordination des équipes et communication aux parties prenantes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Cas d'usage</h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Détection de fuites</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Surveillance continue des installations industrielles pour détecter les fuites de produits chimiques,
                  hydrocarbures ou gaz toxiques. Localisation précise de la source et estimation de l'ampleur de la
                  contamination pour une intervention rapide.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contrôle des émissions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Mesure en continu des émissions atmosphériques (particules fines, NOx, SOx, COV) pour assurer la
                  conformité aux normes environnementales et optimiser les processus de filtration et de traitement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Incidents logistiques</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Surveillance des zones portuaires et d'entreposage pour détecter rapidement les déversements lors des
                  opérations de chargement/déchargement. Activation automatique des procédures de confinement et de
                  dépollution.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conformité réglementaire</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Génération automatique de rapports de conformité pour les autorités environnementales. Historique
                  complet des mesures, incidents et actions correctives pour faciliter les audits et inspections.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Governance & Compliance */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Gouvernance & conformité</h2>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Traçabilité complète</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Toutes les données de mesure sont horodatées, géolocalisées et stockées de manière sécurisée avec
                    piste d'audit complète. Impossibilité de modifier rétroactivement les enregistrements pour garantir
                    l'intégrité des données.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Audits facilités</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Interface dédiée pour les auditeurs et inspecteurs avec accès en lecture seule aux données
                    historiques, rapports d'incidents et preuves de conformité. Export de données dans les formats
                    réglementaires requis.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Rapports pour autorités & assureurs</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Génération automatique de rapports périodiques (mensuels, trimestriels, annuels) conformes aux
                    exigences des autorités environnementales et des compagnies d'assurance. Tableaux de bord
                    personnalisés pour chaque partie prenante.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-12">Bénéfices</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="text-center">
              <TrendingDown className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Réduction des sinistres</h3>
              <p className="text-sm text-muted-foreground">
                Détection précoce et intervention rapide pour minimiser l'impact des incidents environnementaux
              </p>
            </div>

            <div className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Primes maîtrisées</h3>
              <p className="text-sm text-muted-foreground">
                Démonstration objective de la gestion des risques pour négocier de meilleures conditions d'assurance
              </p>
            </div>

            <div className="text-center">
              <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Conformité assurée</h3>
              <p className="text-sm text-muted-foreground">
                Respect automatique des normes environnementales et facilitation des audits réglementaires
              </p>
            </div>

            <div className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold mb-2">Acceptabilité sociale</h3>
              <p className="text-sm text-muted-foreground">
                Transparence envers les riverains et parties prenantes pour maintenir la licence sociale d'opérer
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Protégez vos opérations et l'environnement"
        description="Discutons de vos enjeux de surveillance environnementale et explorons comment notre solution peut réduire vos risques."
        ctaText="Demander une démo"
        ctaHref="/contact"
      />
    </>
  )
}
