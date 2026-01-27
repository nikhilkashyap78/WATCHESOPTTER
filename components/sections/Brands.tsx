"use client"

import { motion } from "framer-motion"

const brands = [
    "ROLEX",
    "PATEK PHILIPPE",
    "AUDEMARS PIGUET",
    "OMEGA",
    "CARTIER",
    "BREITLING",
    "RICHARD MILLE",
    "IWC SCHAFFHAUSEN",
    "TAG HEUER",
    "HUBLOT"
]

export function Brands() {
    return (
        <section className="py-20 bg-stone-950 text-white overflow-hidden border-y border-stone-800">
            <div className="container mx-auto px-6 mb-12 text-center">
                <p className="text-white/40 text-sm font-medium tracking-[0.3em] uppercase">Authorized Retailer For</p>
            </div>

            <div className="flex whitespace-nowrap overflow-hidden">
                <motion.div
                    className="flex gap-16 md:gap-32 px-16 items-center"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {/* Double the list to create seamless loop */}
                    {[...brands, ...brands].map((brand, index) => (
                        <span
                            key={index}
                            className="text-2xl md:text-4xl font-serif font-bold text-stone-600 hover:text-white transition-colors duration-300 cursor-default"
                        >
                            {brand}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
