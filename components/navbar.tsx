"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [locale, setLocale] = useState<"fr" | "en">("fr")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleLocale = () => {
    setLocale(locale === "fr" ? "en" : "fr")
  }

  const solutions = [
    { href: "/solutions/go-to-market", label: locale === "fr" ? "Go-to-Market" : "Go-to-Market" },
    {
      href: "/solutions/amelioration-continue-oee",
      label: locale === "fr" ? "Amélioration Continue & OEE" : "Continuous Improvement & OEE",
    },
    {
      href: "/solutions/pollution-monitoring",
      label: locale === "fr" ? "Surveillance de Pollution" : "Pollution Monitoring",
    },
  ]

  const erpPages = [
    { href: "/services/erp", label: locale === "fr" ? "Vue d'ensemble" : "Overview" },
    { href: "/services/erp/achats", label: locale === "fr" ? "Achats" : "Purchasing" },
    { href: "/services/erp/inventaire", label: locale === "fr" ? "Inventaire" : "Inventory" },
    { href: "/services/erp/fabrication", label: locale === "fr" ? "Fabrication" : "Manufacturing" },
    { href: "/services/erp/ventes", label: locale === "fr" ? "Ventes" : "Sales" },
    { href: "/services/erp/comptabilite", label: locale === "fr" ? "Comptabilité" : "Accounting" },
    { href: "/services/erp/immobilisations", label: locale === "fr" ? "Immobilisations" : "Fixed Assets" },
  ]

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-border/80 bg-background/80 backdrop-blur-xl shadow-sm"
          : "border-transparent bg-background/60 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img src="/images/logo-blue-upgrade.png" alt="Blue Upgrade Technology" className="h-20 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
            >
              {locale === "fr" ? "Accueil" : "Home"}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium">Solutions</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[420px] gap-2 p-4">
                      {solutions.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-all hover:bg-accent/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground hover:translate-x-1"
                            >
                              <div className="text-sm font-medium leading-none">{item.label}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium">ERP</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[420px] gap-2 p-4">
                      {erpPages.map((item) => (
                        <li key={item.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-all hover:bg-accent/50 hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground hover:translate-x-1"
                            >
                              <div className="text-sm font-medium leading-none">{item.label}</div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Link
              href="/a-propos"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
            >
              {locale === "fr" ? "À propos" : "About"}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>

            <button
              onClick={toggleLocale}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all hover:scale-110"
            >
              {locale === "fr" ? "EN" : "FR"}
            </button>

            <Button asChild size="sm" className="shadow-sm hover:shadow-md transition-shadow">
              <Link href="/contact">{locale === "fr" ? "Demander une démo" : "Request a demo"}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden transition-transform hover:scale-110"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            <Link href="/" className="block text-sm font-medium py-2">
              {locale === "fr" ? "Accueil" : "Home"}
            </Link>

            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">Solutions</div>
              {solutions.map((item) => (
                <Link key={item.href} href={item.href} className="block text-sm py-2 pl-4">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-sm font-medium text-muted-foreground">ERP</div>
              {erpPages.map((item) => (
                <Link key={item.href} href={item.href} className="block text-sm py-2 pl-4">
                  {item.label}
                </Link>
              ))}
            </div>

            <Link href="/a-propos" className="block text-sm font-medium py-2">
              {locale === "fr" ? "À propos" : "About"}
            </Link>

            <Link href="/contact" className="block text-sm font-medium py-2">
              Contact
            </Link>

            <button onClick={toggleLocale} className="block text-sm font-medium py-2">
              {locale === "fr" ? "English" : "Français"}
            </button>

            <Button asChild className="w-full">
              <Link href="/contact">{locale === "fr" ? "Demander une démo" : "Request a demo"}</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
