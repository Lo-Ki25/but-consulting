"use client"

import type React from "react"

import { Hero } from "@/components/hero"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from "lucide-react"
import { useState } from "react"
import { submitContactForm, type ContactFormData } from "@/app/actions/contact"

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    nom: "",
    email: "",
    telephone: "",
    societe: "",
    offre: "",
    message: "",
    consentement: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setSubmitStatus("success")
        // Reset form after successful submission
        setTimeout(() => {
          setFormData({
            nom: "",
            email: "",
            telephone: "",
            societe: "",
            offre: "",
            message: "",
            consentement: false,
          })
          setSubmitStatus("idle")
        }, 5000)
      } else {
        setSubmitStatus("error")
        setErrorMessage(result.error || "Une erreur s'est produite")
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      setSubmitStatus("error")
      setErrorMessage("Une erreur inattendue s'est produite. Veuillez réessayer.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Hero
        title="Contactez-nous"
        description="Discutons de vos enjeux et explorons ensemble comment nos solutions peuvent accélérer votre croissance et optimiser vos opérations."
        ctaText="Demander une démo"
        ctaHref="#contact-form"
        image="/images/modern-office-contact.jpg"
        imageAlt="Contactez Blue Upgrade Technology"
        dark
      />

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-6">Coordonnées</h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <a
                        href="mailto:contact@butconsult.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        contact@butconsult.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Téléphone</p>
                      <a
                        href="tel:+212715674815"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +212 715 674 815
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium mb-1">Adresse</p>
                      <p className="text-muted-foreground">
                        Rue Soumaya imm 82, 2ème étage appt n°4
                        <br />
                        Quartier Palmier
                        <br />
                        Casablanca, Maroc
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle>Horaires</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lundi - Vendredi</span>
                      <span className="font-medium">9h00 - 17h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Samedi - Dimanche</span>
                      <span className="font-medium">Fermé</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card id="contact-form" className="border-primary/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Demander une démo</CardTitle>
                  <p className="text-muted-foreground">
                    Remplissez ce formulaire et nous vous contacterons dans les 24 heures.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nom">
                          Nom complet <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="nom"
                          required
                          value={formData.nom}
                          onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                          placeholder="Jean Dupont"
                          disabled={isSubmitting}
                          className="transition-all focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jean.dupont@entreprise.com"
                          disabled={isSubmitting}
                          className="transition-all focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="telephone">Téléphone</Label>
                        <Input
                          id="telephone"
                          type="tel"
                          value={formData.telephone}
                          onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                          placeholder="+1 (514) 123-4567"
                          disabled={isSubmitting}
                          className="transition-all focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="societe">
                          Société <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="societe"
                          required
                          value={formData.societe}
                          onChange={(e) => setFormData({ ...formData, societe: e.target.value })}
                          placeholder="Nom de votre entreprise"
                          disabled={isSubmitting}
                          className="transition-all focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="offre">
                        Offre d'intérêt <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        required
                        value={formData.offre}
                        onValueChange={(value) => setFormData({ ...formData, offre: value })}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger id="offre" className="transition-all focus:ring-2 focus:ring-primary">
                          <SelectValue placeholder="Sélectionnez une offre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gtm">Stratégie Go-to-Market</SelectItem>
                          <SelectItem value="oee">Amélioration Continue & OEE</SelectItem>
                          <SelectItem value="pollution">Surveillance de Pollution</SelectItem>
                          <SelectItem value="erp">Services ERP</SelectItem>
                          <SelectItem value="autre">Autre / Non sûr</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Message <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Décrivez brièvement vos besoins et objectifs..."
                        rows={6}
                        disabled={isSubmitting}
                        className="transition-all focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="consentement"
                        required
                        checked={formData.consentement}
                        onCheckedChange={(checked) => setFormData({ ...formData, consentement: checked as boolean })}
                        disabled={isSubmitting}
                      />
                      <Label htmlFor="consentement" className="text-sm leading-relaxed cursor-pointer">
                        J'accepte que mes données soient utilisées pour me recontacter concernant ma demande.
                        Conformément au RGPD, vous pouvez exercer vos droits d'accès, de rectification et de
                        suppression. <span className="text-destructive">*</span>
                      </Label>
                    </div>

                    {submitStatus === "success" && (
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-start gap-3 animate-fade-in-up">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-emerald-800 dark:text-emerald-200">Message envoyé !</p>
                          <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
                            Merci ! Votre message a été envoyé avec succès. Nous vous contacterons sous 24 heures.
                          </p>
                        </div>
                      </div>
                    )}

                    {submitStatus === "error" && (
                      <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3 animate-fade-in-up">
                        <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-red-800 dark:text-red-200">Erreur</p>
                          <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                            {errorMessage || "Une erreur s'est produite. Veuillez réessayer."}
                          </p>
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full transition-all hover:scale-[1.02] active:scale-[0.98]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="inline-block animate-spin mr-2">⏳</span>
                          Envoi en cours...
                        </>
                      ) : (
                        "Envoyer la demande"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
