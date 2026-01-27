"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Watch } from "@/lib/db"

export default function CollectionPage() {
    const [collection, setCollection] = useState<Watch[]>([])

    useEffect(() => {
        fetch('/api/watches')
            .then(res => res.json())
            .then(data => setCollection(data))
    }, [])

    return (
        <main className="min-h-screen bg-stone-50 selection:bg-amber-100 selection:text-amber-900">
            <Navbar />

            <div className="pt-32 pb-24 container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-stone-900">Complete Collection</h1>
                    <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
                        Explore our diverse range of timepieces, each crafted with the utmost attention to detail and a passion for horological excellence.
                    </p>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mt-8" />
                </motion.div>

                <div className="grid grid-cols-1 gap-16">
                    {collection.map((watch, index) => (
                        <motion.div
                            key={watch.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1 }}
                            className={`group flex flex-col md:flex-row items-center gap-12 rounded-xl overflow-hidden p-8 md:p-12 bg-white shadow-sm border border-stone-100`}
                        >
                            <div className="relative aspect-square w-full md:w-1/2 max-w-md overflow-hidden rounded-lg bg-stone-50">
                                <Image
                                    src={watch.imageUrl}
                                    alt={watch.name}
                                    width={600}
                                    height={600}
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-6">
                                <h2 className="text-4xl font-serif font-bold">{watch.name}</h2>
                                <p className="text-lg leading-relaxed text-stone-600">
                                    {watch.description}
                                </p>
                                <p className="text-3xl font-light text-amber-600">{watch.price}</p>

                                <div className="pt-4">
                                    <Button
                                        variant="luxor"
                                        size="lg"
                                        onClick={() => {
                                            const text = encodeURIComponent(`Hi, I'm interested in the ${watch.name} priced at ${watch.price}.`)
                                            window.open(`https://wa.me/1234567890?text=${text}`, '_blank')
                                        }}
                                    >
                                        Purchase Inquiry
                                    </Button>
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
