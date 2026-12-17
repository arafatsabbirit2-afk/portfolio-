
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

export const runtime = "nodejs";

const contactSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    subject: z.string().trim().min(3).max(150),
    message: z.string().trim().min(10).max(2000),
    website: z.string().max(200).optional(),
});

export async function POST(request: Request) {
    try {
        const rawBody = await request.text();

        if (rawBody.length > 20000) {
            return NextResponse.json(
                { success: false },
                { status: 413 }
            );
        }

        let body;

        try {
            body = JSON.parse(rawBody);
        } catch {
            return NextResponse.json(
                { success: false },
                { status: 400 }
            );
        }

        const result = contactSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid form data",
                },
                { status: 400 }
            );
        }

        const {
            name,
            email,
            subject,
            message,
            website,
        } = result.data;

        // Honeypot spam protection
        if (website) {
            return NextResponse.json(
                { success: false },
                { status: 400 }
            );
        }

        // Environment variables
        const host = process.env.SMTP_HOST;
        const port = Number(process.env.SMTP_PORT);
        const user = process.env.SMTP_USER;
        const pass = process.env.SMTP_PASS?.replace(/\s/g, "");
        const recipient = process.env.SMTP_TO;

        // Environment validation
        if (
            !host ||
            !Number.isInteger(port) ||
            port <= 0 ||
            port > 65535 ||
            !user ||
            !pass ||
            !recipient
        ) {
            console.error("SMTP configuration is incomplete");

            return NextResponse.json(
                {
                    success: false,
                    message: "Email service is not configured",
                },
                { status: 500 }
            );
        }

        // Nodemailer transporter
        const transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,

            auth: {
                user,
                pass,
            },

            connectionTimeout: 10000,
            socketTimeout: 20000,
        });

        // Send email
        await transporter.sendMail({
            from: {
                name: "Portfolio Contact",
                address: user,
            },

            to: recipient,
            replyTo: email,

            subject: "New Portfolio Message",

            text: `
New message from your portfolio

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `,
        });

        console.log("Email sent successfully");

        return NextResponse.json({
            success: true,
            message: "Message sent successfully",
        });

    } catch (error) {
        console.error("Contact email error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to send email",
            },
            { status: 500 }
        );
    }
}
