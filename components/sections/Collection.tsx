"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const watches = [
    {
        id: 1,
        name: "Royal Chronograph",
        description: "18k Gold Finish, Automatic Movement",
        price: "$2,450",
        image: "/images/watch-gold.png",
        bg: "bg-stone-100"
    },
    {
        id: 2,
        name: "Silver Moon",
        description: "Stainless Steel, Sapphire Crystal",
        price: "$1,890",
        image: "/images/watch-silver.png",
        bg: "bg-stone-900 text-white"
    },
    {
        id: 3,
        name: "Midnight Diver",
        description: "Titanium Case, 300m Water Resistance",
        price: "$3,200",
        image: "/images/watch-midnight.png",
        bg: "bg-stone-800 text-white"
    },
    {
        id: 4,
        name: "Vintage Classic",
        description: "Rose Gold, Hand-Stitched Leather",
        price: "$1,550",
        image: "/images/watch-vintage.png",
        bg: "bg-stone-100"
    }
]

export function Collection() {
    return (
        <section className="py-24 bg-white" id="collection">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-stone-900">The Collection</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {watches.map((watch, index) => (
                        <motion.div
                            key={watch.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`group relative overflow-hidden rounded-sm ${watch.bg === 'bg-stone-900 text-white' ? 'bg-stone-900 text-white' : 'bg-stone-50 text-stone-900'}`}
                        >
                            <div className="relative aspect-square w-full overflow-hidden">
                                <Image
                                    src={watch.image}
                                    alt={watch.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
                            </div>

                            <div className="p-8 relative z-10">
                                <h3 className="text-3xl font-serif mb-2">{watch.name}</h3>
                                <p className={`text-sm mb-6 ${watch.bg.includes('text-white') ? 'text-stone-400' : 'text-stone-500'}`}>
                                    {watch.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-medium">{watch.price}</span>
                                    <Button
                                        variant={watch.bg.includes('text-white') ? 'outline' : 'luxor'}
                                        className={watch.bg.includes('text-white') ? 'border-stone-700 text-white hover:bg-white hover:text-black' : ''}
                                        onClick={() => {
                                            const text = encodeURIComponent(`Hi, I'm interested in the ${watch.name} priced at ${watch.price}.`)
                                            window.open(`https://wa.me/1234567890?text=${text}`, '_blank')
                                        }}
                                    >
                                        Buy Now
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
