"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { WatchCard } from "@/components/ui/watch-card"
import type { Watch } from "@/lib/types"

export function Collection() {
    const [watches, setWatches] = useState<Watch[]>([])

    useEffect(() => {
        fetch('/api/watches')
            .then(res => res.json())
            .then(data => setWatches(data))
    }, [])

    return (
        <section className="py-24 bg-stone-50" id="collection">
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

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {watches.map((watch, index) => (
                        <motion.div
                            key={watch.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <WatchCard watch={watch} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
