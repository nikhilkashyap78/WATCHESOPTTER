import { NextResponse } from 'next/server';
import { getWatches, addWatch } from '@/lib/db';

export async function GET() {
    const watches = await getWatches();
    return NextResponse.json(watches);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        // Validate body...
        const newWatch = await addWatch(body);
        return NextResponse.json(newWatch);
    } catch (error) {
        console.error('Error adding watch:', error);
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
