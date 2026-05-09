"use server"

import { Resend } from "resend"
import { ContactEmailTemplate } from "@/components/email-template"

const resend = new Resend(process.env.RESEND_API_KEY)

export interface ContactFormData {
  nom: string
  email: string
  telephone?: string
  societe: string
  offre: string
  message: string
  consentement: boolean
}

export async function submitContactForm(data: ContactFormData) {
  try {
    // Validation
    if (!data.nom || !data.email || !data.societe || !data.offre || !data.message) {
      return {
        success: false,
        error: "Tous les champs obligatoires doivent être remplis.",
      }
    }

    if (!data.consentement) {
      return {
        success: false,
        error: "Vous devez accepter le traitement de vos données.",
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return {
        success: false,
        error: "Adresse email invalide.",
      }
    }

    // Map offer codes to readable names
    const offerNames: Record<string, string> = {
      gtm: "Stratégie Go-to-Market",
      oee: "Amélioration Continue & OEE",
      pollution: "Surveillance de Pollution",
      erp: "Services ERP",
      autre: "Autre / Non sûr",
    }

    const offerName = offerNames[data.offre] || data.offre

    // Send email to your address
    const { data: emailData, error } = await resend.emails.send({
      from: "Blue Upgrade Technology <onboarding@resend.dev>", // You'll need to verify your domain
      to: ["bentabet.chouaib25@gmail.com"],
      replyTo: data.email,
      subject: `Nouvelle demande de contact - ${offerName}`,
      react: ContactEmailTemplate({
        nom: data.nom,
        email: data.email,
        telephone: data.telephone || "Non fourni",
        societe: data.societe,
        offre: offerName,
        message: data.message,
      }),
    })

    if (error) {
      console.error("[v0] Email sending error:", error)
      return {
        success: false,
        error: "Erreur lors de l'envoi de l'email. Veuillez réessayer.",
      }
    }

    // Send confirmation email to the client
    await resend.emails.send({
      from: "Blue Upgrade Technology <onboarding@resend.dev>",
      to: [data.email],
      subject: "Confirmation de votre demande - Blue Upgrade Technology",
      react: ConfirmationEmailTemplate({
        nom: data.nom,
        offre: offerName,
      }),
    })

    return {
      success: true,
      message: "Votre demande a été envoyée avec succès !",
    }
  } catch (error) {
    console.error("[v0] Contact form submission error:", error)
    return {
      success: false,
      error: "Une erreur inattendue s'est produite. Veuillez réessayer.",
    }
  }
}

// Confirmation email template component
function ConfirmationEmailTemplate({ nom, offre }: { nom: string; offre: string }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ backgroundColor: "#0f172a", padding: "40px 20px", textAlign: "center" }}>
        <h1 style={{ color: "#ffffff", margin: 0 }}>Blue Upgrade Technology</h1>
      </div>
      <div style={{ padding: "40px 20px", backgroundColor: "#ffffff" }}>
        <h2 style={{ color: "#0f172a", marginTop: 0 }}>Bonjour {nom},</h2>
        <p style={{ color: "#475569", lineHeight: "1.6" }}>
          Nous avons bien reçu votre demande concernant <strong>{offre}</strong>.
        </p>
        <p style={{ color: "#475569", lineHeight: "1.6" }}>
          Notre équipe examinera votre demande et vous contactera dans les 24 heures ouvrables.
        </p>
        <p style={{ color: "#475569", lineHeight: "1.6" }}>
          En attendant, n'hésitez pas à explorer nos solutions sur notre site web.
        </p>
        <div style={{ marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #e2e8f0" }}>
          <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>
            Cordialement,
            <br />
            L'équipe Blue Upgrade Technology
          </p>
        </div>
      </div>
      <div style={{ backgroundColor: "#f8fafc", padding: "20px", textAlign: "center" }}>
        <p style={{ color: "#64748b", fontSize: "12px", margin: 0 }}>
          © 2025 Blue Upgrade Technology. Tous droits réservés.
        </p>
      </div>
    </div>
  )
}
