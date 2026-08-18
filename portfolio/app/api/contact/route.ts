import { NextResponse } from 'next/server';

interface ContactRequestBody {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    let body: ContactRequestBody;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid JSON payload.',
        },
        { status: 400 }
      );
    }

    const { name, email, message } = body || {};
    const errors: Record<string, string> = {};

    // Validate Name
    if (!name || typeof name !== 'string' || !name.trim()) {
      errors.name = 'Name is required.';
    }

    // Validate Email
    if (!email || typeof email !== 'string' || !email.trim()) {
      errors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please provide a valid email address.';
    }

    // Validate Message
    if (!message || typeof message !== 'string' || !message.trim()) {
      errors.message = 'Message is required.';
    }

    // Return 400 Bad Request if validation fails
    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: errors,
        },
        { status: 400 }
      );
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Message received successfully',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'Internal Server Error',
      },
      { status: 500 }
    );
  }
}
