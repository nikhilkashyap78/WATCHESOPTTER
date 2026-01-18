"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

const posts = [
    {
        id: 1,
        slug: "art-of-craftsmanship",
        title: "The Art of Craftsmanship",
        excerpt: "Discover the intricate process behind every Luxor movement, where centuries-old traditions meet modern precision engineering.",
        date: "October 12, 2025",
        image: "/images/blog-craftsmanship.png",
        category: "Behind the Scenes"
    },
    {
        id: 2,
        slug: "sourcing-excellence",
        title: "Sourcing Excellence",
        excerpt: "From ethically sourced gold to aerospace-grade titanium, explore the materials that define the durability and beauty of our timepieces.",
        date: "September 28, 2025",
        image: "/images/blog-materials.png",
        category: "Materials"
    },
    {
        id: 3,
        slug: "history-of-horology",
        title: "A Brief History of Horology",
        excerpt: "Tracing the evolution of timekeeping from the first mechanical clocks to the wrist-worn masterpieces of today.",
        date: "September 15, 2025",
        image: "/images/blog-history.png",
        category: "History"
    }
]

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-stone-50 selection:bg-amber-100 selection:text-amber-900">
            <Navbar />

            <div className="pt-32 pb-24 container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">The Journal</h1>
                    <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
                        Stories from the world of Luxor, featuring insights into our craft, heritage, and the lifestyle of the modern collector.
                    </p>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mt-8" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer flex flex-col gap-4"
                        >
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone-200">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-widest text-stone-900 rounded-sm">
                                    {post.category}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="text-xs text-stone-400 font-medium uppercase tracking-wide">
                                    {post.date}
                                </div>
                                <h3 className="text-2xl font-serif font-bold group-hover:text-amber-700 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-stone-600 leading-relaxed line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="pt-2">
                                    <span className="text-sm font-medium border-b border-stone-300 pb-1 group-hover:border-amber-700 transition-colors inline-block">
                                        Read Story
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    )
}
