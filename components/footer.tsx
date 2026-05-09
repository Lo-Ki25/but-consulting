import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company */}
          <div>
            <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
              <img
                src="/images/logo-blue-upgrade.png"
                alt="Blue Upgrade Technology"
                className="h-24 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Conseil stratégique et technologique pour entreprises industrielles.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold mb-6">Solutions</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/solutions/go-to-market"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Go-to-Market
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/amelioration-continue-oee"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Amélioration Continue & OEE
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/pollution-monitoring"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Surveillance de Pollution
                </Link>
              </li>
            </ul>
          </div>

          {/* ERP */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services ERP</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/services/erp"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Vue d'ensemble
                </Link>
              </li>
              <li>
                <Link
                  href="/services/erp/achats"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Achats
                </Link>
              </li>
              <li>
                <Link
                  href="/services/erp/inventaire"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Inventaire
                </Link>
              </li>
              <li>
                <Link
                  href="/services/erp/fabrication"
                  className="hover:text-accent transition-all hover:translate-x-1 inline-block"
                >
                  Fabrication
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 text-accent" />
                <a href="mailto:contact@butconsult.com" className="hover:text-accent transition-colors">
                  contact@butconsult.com
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0 text-accent" />
                <a href="tel:+212715674815" className="hover:text-accent transition-colors">
                  +212 715 674 815
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-accent" />
                <span>
                  Rue Soumaya imm 82, 2ème étage appt n°4
                  <br />
                  Quartier Palmier, Casablanca, Maroc
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="text-slate-400 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Blue Upgrade Technology. Tous droits réservés.</p>
            <p className="text-xs mt-1">
              Développé par{" "}
              <a
                href="https://netnook.solutions/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-medium"
              >
                Netnook Solution
              </a>
            </p>
          </div>
          <div className="flex gap-8 items-center">
            <Link href="/mentions-legales" className="hover:text-accent transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-accent transition-colors">
              Confidentialité
            </Link>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
