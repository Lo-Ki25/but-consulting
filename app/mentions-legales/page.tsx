import { Hero } from "@/components/hero"
import { Building2, Mail, Phone, MapPin, Globe, Shield } from "lucide-react"

export const metadata = {
  title: "Mentions Légales | Blue Upgrade Technology",
  description: "Mentions légales et informations juridiques de Blue Upgrade Technology",
}

export default function MentionsLegalesPage() {
  return (
    <main>
      <Hero
        title="Mentions Légales"
        subtitle="Informations Juridiques"
        description="Informations légales et réglementaires concernant Blue Upgrade Technology"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Éditeur du site */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <Building2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Éditeur du Site</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p className="text-lg font-semibold text-foreground">Blue Upgrade Technology</p>
                  <p>Forme juridique : Société à responsabilité limitée (SARL)</p>
                  <div className="flex items-start gap-2 mt-4">
                    <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <p>
                      Rue Soumaya imm 82, 2ème étage appt n°4
                      <br />
                      Quartier Palmier
                      <br />
                      Casablanca, Maroc
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-accent" />
                    <a href="mailto:contact@butconsult.com" className="text-accent hover:underline">
                      contact@butconsult.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-accent" />
                    <a href="tel:+212715674815" className="text-accent hover:underline">
                      +212 715 674 815
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Développement et hébergement */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <Globe className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Développement du Site</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    Ce site web a été développé par{" "}
                    <a
                      href="https://netnook.solutions/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent font-semibold hover:underline"
                    >
                      Netnook Solution
                    </a>
                  </p>
                  <p className="text-sm">
                    Netnook Solution est une agence spécialisée dans le développement de solutions web et digitales sur
                    mesure.
                  </p>
                  <div className="mt-4 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <p className="text-sm font-medium text-foreground">
                      Tous les droits de développement et de conception sont réservés à Netnook Solution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
              <div className="w-full">
                <h2 className="text-2xl font-bold text-foreground mb-4">Propriété Intellectuelle</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    L'ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes, etc.) est la propriété
                    exclusive de Blue Upgrade Technology et de Netnook Solution, sauf mention contraire.
                  </p>
                  <p>
                    Toute reproduction, distribution, modification, adaptation, retransmission ou publication de ces
                    différents éléments est strictement interdite sans l'accord écrit préalable de Blue Upgrade
                    Technology et Netnook Solution.
                  </p>
                  <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
                    <p className="font-semibold text-foreground mb-2">
                      © {new Date().getFullYear()} Blue Upgrade Technology
                    </p>
                    <p className="text-sm">Tous droits réservés.</p>
                    <p className="text-sm mt-2">
                      Développé par{" "}
                      <a
                        href="https://netnook.solutions/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent font-medium hover:underline"
                      >
                        Netnook Solution
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Protection des données */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-4">Protection des Données Personnelles</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement
                des données à caractère personnel, vous disposez d'un droit d'accès, de rectification et d'opposition
                aux données personnelles vous concernant.
              </p>
              <p>
                Pour exercer ce droit, vous pouvez nous contacter à l'adresse suivante :{" "}
                <a href="mailto:contact@butconsult.com" className="text-accent hover:underline">
                  contact@butconsult.com
                </a>
              </p>
              <p>
                Les informations recueillies via le formulaire de contact sont enregistrées dans un fichier informatisé
                par Blue Upgrade Technology pour la gestion des demandes de contact et de devis. Elles sont conservées
                pendant 3 ans et sont destinées uniquement à l'équipe commerciale et technique de Blue Upgrade
                Technology.
              </p>
            </div>
          </div>

          {/* Cookies */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-4">Cookies</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Ce site peut utiliser des cookies pour améliorer l'expérience utilisateur et analyser le trafic. Les
                cookies sont de petits fichiers texte stockés sur votre appareil lors de votre visite.
              </p>
              <p>
                Vous pouvez configurer votre navigateur pour refuser les cookies ou être averti de leur dépôt.
                Cependant, certaines fonctionnalités du site peuvent ne pas fonctionner correctement sans cookies.
              </p>
            </div>
          </div>

          {/* Responsabilité */}
          <div className="mb-12 p-8 bg-card rounded-2xl border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-4">Limitation de Responsabilité</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Blue Upgrade Technology s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées
                sur ce site. Toutefois, Blue Upgrade Technology ne peut garantir l'exactitude, la précision ou
                l'exhaustivité des informations mises à disposition sur ce site.
              </p>
              <p>
                Blue Upgrade Technology ne pourra être tenue responsable des dommages directs ou indirects résultant de
                l'accès au site ou de l'utilisation du site, y compris l'inaccessibilité, les pertes de données,
                détériorations, destructions ou virus qui pourraient affecter l'équipement informatique de
                l'utilisateur.
              </p>
            </div>
          </div>

          {/* Droit applicable */}
          <div className="p-8 bg-card rounded-2xl border border-border shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-4">Droit Applicable</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Les présentes mentions légales sont régies par le droit marocain. Tout litige relatif à l'utilisation de
                ce site sera soumis à la compétence exclusive des tribunaux de Casablanca, Maroc.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-12 p-6 bg-accent/5 rounded-xl border border-accent/20">
            <h3 className="text-lg font-semibold text-foreground mb-3">Questions ou Réclamations</h3>
            <p className="text-muted-foreground mb-4">
              Pour toute question concernant ces mentions légales ou pour exercer vos droits, vous pouvez nous contacter
              :
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a href="mailto:contact@butconsult.com" className="text-accent hover:underline">
                  contact@butconsult.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href="tel:+212715674815" className="text-accent hover:underline">
                  +212 715 674 815
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
