"use server"

import { z } from "zod"
import { sendEmail } from "@/app/email" // Assuming this is the email sending function

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
})

// Email configuration
const ADMIN_EMAIL = "mario@wsnh.co.za"

export async function sendContactForm(formData: {
  name: string
  email: string
  message: string
}) {
  // This is a placeholder function since we're now using Formspree
  // The actual form submission is handled by Formspree directly
  console.log("Contact form data:", formData)

  // Simulate processing time
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // In a real implementation, you might want to:
  // - Log the submission
  // - Send to a database
  // - Send notification emails
  // - etc.

  return { success: true, message: "Form submitted successfully" }
}

export async function submitQuoteRequest(formData: FormData) {
  // This is also a placeholder since we're using direct mailto links
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  console.log("Quote request:", { name, email, message })

  // Simulate processing
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return { success: true }
}

// Email notification function (unchanged)
async function sendEmailNotification(formData: {
  name: string
  email: string
  phone?: string
  message: string
}) {
  const emailData = {
    to: ADMIN_EMAIL,
    subject: "New Contact Submission from WSNH Website",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #AD0C12; color: white; padding: 20px; text-align: center;">
          <h1>New Contact Submission</h1>
          <p>WS New Horizons Website</p>
        </div>
        
        <div style="padding: 20px; background-color: #f9f9f9;">
          <h2 style="color: #AD0C12;">Contact Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${formData.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                <a href="mailto:${formData.email}" style="color: #AD0C12;">${formData.email}</a>
              </td>
            </tr>
            ${
              formData.phone
                ? `
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                <a href="tel:${formData.phone?.replace(/\D/g, "")}" style="color: #AD0C12;">${formData.phone}</a>
              </td>
            </tr>
            `
                : ""
            }
          </table>
          
          <h3 style="color: #AD0C12; margin-top: 20px;">Message:</h3>
          <div style="background-color: white; padding: 15px; border-left: 4px solid #AD0C12; margin: 10px 0;">
            ${formData.message.replace(/\n/g, "<br>")}
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #e8f4f8; border-radius: 5px;">
            <p style="margin: 0; color: #666;">
              <strong>Quick Actions:</strong><br>
              <a href="mailto:${formData.email}?subject=Re: Your inquiry to WS New Horizons" 
                 style="color: #AD0C12; text-decoration: none;">📧 Reply via Email</a> | 
              <a href="https://wa.me/${formData.phone?.replace(/\D/g, "")}" 
                 style="color: #AD0C12; text-decoration: none;">💬 WhatsApp</a>
            </p>
          </div>
        </div>
        
        <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
          <p>This email was automatically generated from the WS New Horizons website contact form.</p>
          <p>Submitted on: ${new Date().toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })}</p>
        </div>
      </div>
    `,
    text: `
New Contact Submission - WS New Horizons Website

Name: ${formData.name}
Email: ${formData.email}
${formData.phone ? `Phone: ${formData.phone}` : ""}

Message:
${formData.message}

Submitted on: ${new Date().toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg" })}
    `,
  }

  // Implement your preferred email service here
  await sendEmail(emailData)

  console.log("Email notification sent to:", ADMIN_EMAIL)
  console.log("Email data:", emailData)

  return true
}

// Simple server action for contact form fallback
export async function sendContactFormFallback(formData: {
  name: string
  email: string
  phone?: string
  message: string
}) {
  // This is now just a fallback - the main form will use Formspree
  console.log("Contact form submission:", formData)

  return {
    success: true,
    message: "Thank you for your message! We'll get back to you soon.",
  }
}
