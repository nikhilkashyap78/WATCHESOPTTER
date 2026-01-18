"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-stone-950 text-white">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/hero.png"
                    alt="Luxury Watch Detail"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            </div>

            {/* Content */}
            <div className="relative container mx-auto px-6 h-full flex flex-col items-start justify-center pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="max-w-2xl space-y-6"
                >
                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Timeless <br className="hidden md:block" />
                        <span className="text-stone-300">Elegance.</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg md:text-xl text-stone-300 max-w-lg font-light leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        Crafted for those who appreciate the poetry of precision.
                        Discover the new chronograph collection inspired by the golden age of horology.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="pt-4"
                    >
                        <Button
                            variant="luxor"
                            className="bg-white text-stone-950 hover:bg-stone-200"
                            onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Discover Collection
                        </Button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <span className="text-xs tracking-widest uppercase">Scroll</span>
                <motion.div
                    className="w-[1px] h-12 bg-stone-500"
                    initial={{ height: 0 }}
                    animate={{ height: 48 }}
                    transition={{ delay: 2, duration: 1.5 }}
                />
            </motion.div>
        </section>
    )
}
