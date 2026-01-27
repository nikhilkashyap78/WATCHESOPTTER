import { NextResponse } from 'next/server';
import { getBlogs, addBlog } from '@/lib/db';

export async function GET() {
    const blogs = await getBlogs();
    return NextResponse.json(blogs);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const newBlog = await addBlog(body);
        return NextResponse.json(newBlog);
    } catch (error) {
        console.error('Error adding blog:', error);
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
