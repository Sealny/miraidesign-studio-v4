import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  budget: z.string().min(2),
  timeline: z.string().min(2),
  project: z.string().min(20),
  consent: z.literal(true),
})

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = contactSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please check the form fields and try again.',
        issues: parsed.error.flatten(),
      },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || 'Mirai Design Studio <onboarding@resend.dev>'

  if (!apiKey || !to) {
    return NextResponse.json(
      {
        ok: false,
        fallback: true,
        message: 'Email delivery is not configured.',
      },
      { status: 503 },
    )
  }

  const resend = new Resend(apiKey)
  const { name, email, company, budget, timeline, project } = parsed.data

  const subject = `New inquiry from ${name} (${company})`
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company}`,
    `Budget: ${budget}`,
    `Timeline: ${timeline}`,
    '',
    'Project details:',
    project,
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1d1f19; line-height: 1.6;">
      <h1 style="font-size: 22px; margin-bottom: 20px;">New Mirai Design Studio inquiry</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Budget:</strong> ${budget}</p>
      <p><strong>Timeline:</strong> ${timeline}</p>
      <p><strong>Project details:</strong></p>
      <p>${project.replace(/\n/g, '<br />')}</p>
    </div>
  `

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    })

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: 'The inquiry could not be delivered.',
        },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Unexpected delivery error.',
      },
      { status: 500 },
    )
  }
}
