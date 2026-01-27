import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'lib', 'data.json');

export interface Watch {
    id: number;
    name: string;
    description: string;
    price: string;
    imageId?: string;
    imageUrl: string;
}

export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    category: string;
    content?: string;
}

interface Data {
    watches: Watch[];
    blogs: BlogPost[];
}

async function readData(): Promise<Data> {
    try {
        const data = await fs.readFile(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading data:", error);
        return { watches: [], blogs: [] };
    }
}

async function writeData(data: Data): Promise<void> {
    try {
        await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error writing data:", error);
    }
}

export async function getWatches(): Promise<Watch[]> {
    const data = await readData();
    return data.watches;
}

export async function addWatch(watch: Omit<Watch, 'id'>): Promise<Watch> {
    const data = await readData();
    const newWatch = { ...watch, id: Date.now() }; // Simple ID generation
    data.watches.push(newWatch);
    await writeData(data);
    return newWatch;
}

export async function getBlogs(): Promise<BlogPost[]> {
    const data = await readData();
    return data.blogs;
}

export async function addBlog(blog: Omit<BlogPost, 'id'>): Promise<BlogPost> {
    const data = await readData();
    const newBlog = { ...blog, id: Date.now() };
    data.blogs.push(newBlog);
    await writeData(data);
    return newBlog;
}
