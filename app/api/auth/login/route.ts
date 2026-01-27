import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    const body = await request.json();
    const { username, password } = body;

    // Hardcoded for demo purposes
    if (username === 'admin' && password === 'admin') {
        // In a real app, set a secure HTTP-only cookie here
        // For this demo, we'll just return success and let the client handle state
        return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
}
