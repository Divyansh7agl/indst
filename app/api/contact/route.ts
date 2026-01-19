import { ContactSubmission } from '@/types';
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, company, phone, message } = body as ContactSubmission;

        // 1. Validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields: name, email, and message are required.' },
                { status: 400 }
            );
        }

        // 2. Database Insertion
        // Note: 'company' field is excluded because it does not exist in the Supabase table schema.
        const { error: supabaseError } = await supabase
            .from('contact_submissions')
            .insert([{ name, email, phone, message }]);

        if (supabaseError) {
            console.error('Supabase error:', supabaseError);
            throw new Error(`Supabase Error: ${supabaseError.message} (${supabaseError.code})`);
        }

        // 3. Send Email Notification (Resend)
        try {
            const adminEmail = process.env.ADMIN_EMAIL || 'onboarding@resend.dev'; // Fallback for testing

            await resend.emails.send({
                from: 'Contact Form <onboarding@resend.dev>',
                to: adminEmail,
                subject: `New Contact Submission from ${name}`,
                html: `
                    <h2>New Message Received</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Company:</strong> ${company || 'N/A'}</p>
                    <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                    <p><strong>Message:</strong></p>
                    <p>${message}</p>
                `
            });
            console.log('Email notification sent successfully to:', adminEmail);
        } catch (emailError) {
            // Log but do not fail the request since DB insert was successful
            console.error('Failed to send email notification:', emailError);
        }

        console.log('Received contact submission:', { name, email, company, phone, message });

        // 3. Success Response
        return NextResponse.json(
            { message: 'Message received successfully.' },
            { status: 200 }
        );

    } catch (error: any) {
        console.error('Error processing contact submission:', error);

        // Detailed error for debugging
        const errorMessage = error.message || 'Unknown error occurred';
        const errorDetails = error.details || error.hint || '';

        return NextResponse.json(
            { error: `Internal Server Error: ${errorMessage} ${errorDetails}` },
            { status: 500 }
        );
    }
}
