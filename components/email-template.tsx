import type * as React from "react"

interface ContactEmailTemplateProps {
  nom: string
  email: string
  telephone: string
  societe: string
  offre: string
  message: string
}

export const ContactEmailTemplate: React.FC<Readonly<ContactEmailTemplateProps>> = ({
  nom,
  email,
  telephone,
  societe,
  offre,
  message,
}) => (
  <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "0 auto" }}>
    <div style={{ backgroundColor: "#0f172a", padding: "40px 20px", textAlign: "center" }}>
      <h1 style={{ color: "#ffffff", margin: 0, fontSize: "24px" }}>Nouvelle Demande de Contact</h1>
    </div>

    <div style={{ padding: "40px 20px", backgroundColor: "#ffffff" }}>
      <h2 style={{ color: "#0f172a", marginTop: 0, fontSize: "20px" }}>Récapitulatif de la demande</h2>

      <div style={{ marginBottom: "30px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  fontWeight: "bold",
                  color: "#475569",
                  width: "140px",
                }}
              >
                Nom complet
              </td>
              <td style={{ padding: "12px", color: "#0f172a" }}>{nom}</td>
            </tr>
            <tr>
              <td
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  fontWeight: "bold",
                  color: "#475569",
                }}
              >
                Email
              </td>
              <td style={{ padding: "12px", color: "#0f172a" }}>
                <a href={`mailto:${email}`} style={{ color: "#0ea5e9", textDecoration: "none" }}>
                  {email}
                </a>
              </td>
            </tr>
            <tr>
              <td
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  fontWeight: "bold",
                  color: "#475569",
                }}
              >
                Téléphone
              </td>
              <td style={{ padding: "12px", color: "#0f172a" }}>{telephone}</td>
            </tr>
            <tr>
              <td
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  fontWeight: "bold",
                  color: "#475569",
                }}
              >
                Société
              </td>
              <td style={{ padding: "12px", color: "#0f172a" }}>{societe}</td>
            </tr>
            <tr>
              <td
                style={{
                  padding: "12px",
                  backgroundColor: "#f8fafc",
                  fontWeight: "bold",
                  color: "#475569",
                }}
              >
                Offre d'intérêt
              </td>
              <td style={{ padding: "12px", color: "#0f172a" }}>
                <span
                  style={{
                    backgroundColor: "#0ea5e9",
                    color: "#ffffff",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                >
                  {offre}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h3 style={{ color: "#0f172a", fontSize: "16px", marginBottom: "12px" }}>Message</h3>
        <div
          style={{
            backgroundColor: "#f8fafc",
            padding: "20px",
            borderRadius: "8px",
            borderLeft: "4px solid #0ea5e9",
          }}
        >
          <p style={{ color: "#475569", lineHeight: "1.6", margin: 0, whiteSpace: "pre-wrap" }}>{message}</p>
        </div>
      </div>

      <div style={{ marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #e2e8f0" }}>
        <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>
          Cette demande a été soumise via le formulaire de contact du site web Blue Upgrade Technology.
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
