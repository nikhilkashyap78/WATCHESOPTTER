"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Watch, BlogPost } from "@/lib/db"

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState<'watches' | 'blogs'>('watches')
    const [watches, setWatches] = useState<Watch[]>([])
    const [blogs, setBlogs] = useState<BlogPost[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    // Form States
    const [isUploading, setIsUploading] = useState(false)
    const [newWatch, setNewWatch] = useState({ name: '', description: '', price: '', imageUrl: '' })
    const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', category: '', content: '', imageUrl: '' })

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const [watchesRes, blogsRes] = await Promise.all([
                fetch('/api/watches'),
                fetch('/api/blogs')
            ])
            setWatches(await watchesRes.json())
            setBlogs(await blogsRes.json())
            setIsLoading(false)
        } catch (error) {
            console.error("Failed to fetch data")
        }
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'watch' | 'blog') => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        const formData = new FormData()
        formData.append('file', file)

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            })
            const data = await res.json()

            if (type === 'watch') {
                setNewWatch(prev => ({ ...prev, imageUrl: data.url }))
            } else {
                setNewBlog(prev => ({ ...prev, imageUrl: data.url }))
            }
        } catch (error) {
            console.error("Upload failed")
        } finally {
            setIsUploading(false)
        }
    }

    const handleAddWatch = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newWatch.imageUrl) return alert("Please upload an image")

        const res = await fetch('/api/watches', {
            method: 'POST',
            body: JSON.stringify(newWatch)
        })

        if (res.ok) {
            setNewWatch({ name: '', description: '', price: '', imageUrl: '' })
            fetchData()
        }
    }

    const handleAddBlog = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newBlog.imageUrl) return alert("Please upload an image")

        const res = await fetch('/api/blogs', {
            method: 'POST',
            body: JSON.stringify({
                ...newBlog,
                slug: newBlog.title.toLowerCase().replace(/\s+/g, '-'),
                date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
            })
        })

        if (res.ok) {
            setNewBlog({ title: '', excerpt: '', category: '', content: '', imageUrl: '' })
            fetchData()
        }
    }

    if (isLoading) return <div className="p-10 text-center">Loading...</div>

    return (
        <div className="min-h-screen bg-stone-50 p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-serif font-bold text-stone-900">Admin Dashboard</h1>
                    <Button variant="outline" onClick={() => router.push('/')}>Back to Site</Button>
                </div>

                <div className="flex space-x-4 border-b border-stone-200">
                    <button
                        onClick={() => setActiveTab('watches')}
                        className={`pb-4 px-4 font-medium transition-colors ${activeTab === 'watches' ? 'border-b-2 border-amber-600 text-amber-900' : 'text-stone-500'}`}
                    >
                        Watches
                    </button>
                    <button
                        onClick={() => setActiveTab('blogs')}
                        className={`pb-4 px-4 font-medium transition-colors ${activeTab === 'blogs' ? 'border-b-2 border-amber-600 text-amber-900' : 'text-stone-500'}`}
                    >
                        Blogs
                    </button>
                </div>

                {activeTab === 'watches' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            <h2 className="text-xl font-bold">Existing Watches</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {watches.map(watch => (
                                    <Card key={watch.id} className="overflow-hidden">
                                        <div className="relative h-48 w-full bg-stone-100">
                                            <Image src={watch.imageUrl} alt={watch.name} fill className="object-cover" />
                                        </div>
                                        <CardContent className="p-4">
                                            <h3 className="font-bold">{watch.name}</h3>
                                            <p className="text-sm text-stone-500">{watch.price}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <Card className="h-fit">
                            <CardHeader>
                                <CardTitle>Add New Watch</CardTitle>
                                <CardDescription>Add a new timepiece to the collection</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleAddWatch} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Watch Name</Label>
                                        <Input value={newWatch.name} onChange={e => setNewWatch({ ...newWatch, name: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Price</Label>
                                        <Input value={newWatch.price} onChange={e => setNewWatch({ ...newWatch, price: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Description</Label>
                                        <Textarea value={newWatch.description} onChange={e => setNewWatch({ ...newWatch, description: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Image</Label>
                                        <Input type="file" onChange={e => handleFileUpload(e, 'watch')} />
                                        {newWatch.imageUrl && <p className="text-xs text-green-600">Image uploaded!</p>}
                                        {isUploading && <p className="text-xs text-amber-600">Uploading...</p>}
                                    </div>
                                    <Button type="submit" disabled={isUploading} className="w-full bg-stone-900 text-white hover:bg-stone-800">
                                        Add Watch
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            <h2 className="text-xl font-bold">Existing Blog Posts</h2>
                            <div className="space-y-4">
                                {blogs.map(blog => (
                                    <Card key={blog.id} className="flex gap-4 p-4 items-center">
                                        <div className="relative h-20 w-32 shrink-0 bg-stone-100 rounded-md overflow-hidden">
                                            <Image src={blog.image} alt={blog.title} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold">{blog.title}</h3>
                                            <p className="text-sm text-stone-500">{blog.date} • {blog.category}</p>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        <Card className="h-fit">
                            <CardHeader>
                                <CardTitle>Add New Blog Post</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleAddBlog} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Title</Label>
                                        <Input value={newBlog.title} onChange={e => setNewBlog({ ...newBlog, title: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Category</Label>
                                        <Input value={newBlog.category} onChange={e => setNewBlog({ ...newBlog, category: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Excerpt</Label>
                                        <Textarea value={newBlog.excerpt} onChange={e => setNewBlog({ ...newBlog, excerpt: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Cover Image</Label>
                                        <Input type="file" onChange={e => handleFileUpload(e, 'blog')} />
                                        {newBlog.imageUrl && <p className="text-xs text-green-600">Image uploaded!</p>}
                                        {isUploading && <p className="text-xs text-amber-600">Uploading...</p>}
                                    </div>
                                    <Button type="submit" disabled={isUploading} className="w-full bg-stone-900 text-white hover:bg-stone-800">
                                        Publish Post
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    )
}
