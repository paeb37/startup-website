import { NextRequest, NextResponse } from 'next/server';

/**
 * API Route for Demo Request Form Submission
 *
 * This endpoint receives form data from the demo request modal and sends it via email.
 *
 * CONFIGURATION OPTIONS:
 *
 * Option 1: Web3Forms (Recommended - Simple & Free)
 * ================================================
 * 1. Sign up at https://web3forms.com
 * 2. Get your access key
 * 3. Add to .env.local: WEB3FORMS_ACCESS_KEY=your_key_here
 * 4. Uncomment the Web3Forms implementation below
 *
 * Option 2: Formspree
 * ===================
 * 1. Sign up at https://formspree.io
 * 2. Create a new form and get your form ID
 * 3. Add to .env.local: FORMSPREE_FORM_ID=your_form_id
 * 4. Uncomment the Formspree implementation below
 *
 * Option 3: Resend (For production use)
 * ======================================
 * 1. Sign up at https://resend.com
 * 2. Get your API key
 * 3. Install: npm install resend
 * 4. Add to .env.local: RESEND_API_KEY=your_key_here
 * 5. Uncomment the Resend implementation below
 */

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  firmSize: string;
  hearAbout: string;
  notes?: string;
}

export async function POST(request: NextRequest) {
  // Validate environment variable exists
  if (!process.env.WEB3FORMS_ACCESS_KEY) {
    console.error('WEB3FORMS_ACCESS_KEY is not configured');
    return NextResponse.json(
      { error: 'Email service is not configured. Please contact support.' },
      { status: 503 }
    );
  }

  try {
    const formData: FormData = await request.json();

    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.firmSize || !formData.hearAbout) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Server-side email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return NextResponse.json(
        { error: 'Invalid email address format' },
        { status: 400 }
      );
    }

    // Sanitize user input
    const sanitizeInput = (input: string): string => {
      return input
        .trim()
        .replace(/[<>]/g, '') // Remove potential HTML tags
        .substring(0, 1000); // Limit length
    };

    const sanitizedData = {
      firstName: sanitizeInput(formData.firstName),
      lastName: sanitizeInput(formData.lastName),
      email: formData.email.trim().toLowerCase(),
      firmSize: formData.firmSize,
      hearAbout: formData.hearAbout,
      notes: formData.notes ? sanitizeInput(formData.notes) : '',
    };

    // ============================================================
    // Web3Forms Implementation
    // ============================================================
    const web3FormsResponse = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY,
        subject: `New Demo Request from ${sanitizedData.firstName} ${sanitizedData.lastName}`,
        from_name: `${sanitizedData.firstName} ${sanitizedData.lastName}`,
        email: sanitizedData.email, // Reply-to address
        // Custom fields for better email formatting
        'First Name': sanitizedData.firstName,
        'Last Name': sanitizedData.lastName,
        'Email': sanitizedData.email,
        'Firm Size': sanitizedData.firmSize,
        'How They Heard About Us': sanitizedData.hearAbout,
        'Notes': sanitizedData.notes || 'N/A',
        'Submission Date': new Date().toLocaleString('en-US', {
          timeZone: 'America/New_York',
          dateStyle: 'full',
          timeStyle: 'long'
        }),
      }),
    });

    if (!web3FormsResponse.ok) {
      const errorText = await web3FormsResponse.text();
      console.error('Web3Forms API error:', errorText);
      throw new Error('Failed to send email via Web3Forms');
    }

    // Log successful submission
    console.log('[Demo Request Submitted]', {
      timestamp: new Date().toISOString(),
      email: sanitizedData.email,
      firmSize: sanitizedData.firmSize,
      hearAbout: sanitizedData.hearAbout,
    });

    return NextResponse.json(
      { message: 'Demo request submitted successfully! We\'ll be in touch soon.' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing form submission:', error);

    // Check if it's a Web3Forms-specific error
    if (error instanceof Error && error.message.includes('Web3Forms')) {
      return NextResponse.json(
        {
          error: 'Failed to send your request. Please try again or contact support.',
          details: process.env.NODE_ENV === 'development' ? error.message : undefined
        },
        { status: 503 } // Service Unavailable
      );
    }

    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
