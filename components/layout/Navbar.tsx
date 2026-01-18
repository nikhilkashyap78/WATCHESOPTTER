"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    return (
        <motion.header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-stone-100 py-3"
                    : "bg-transparent py-6"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link
                    href="/"
                    className={cn(
                        "text-2xl font-serif font-bold tracking-tight z-50",
                        isScrolled ? "text-stone-900" : "text-white"
                    )}
                >
                    LUXOR
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {[
                        ["Collection", "/collection"],
                        ["Story", "/story"],
                        ["Journal", "/blog"],
                        ["Contact", "/contact"],
                    ].map(([label, href]) => (
                        <Link
                            key={label}
                            href={href}
                            className={cn(
                                "text-sm font-medium tracking-wide transition-colors",
                                isScrolled
                                    ? "text-stone-600 hover:text-stone-900"
                                    : "text-stone-300 hover:text-white"
                            )}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <button className={cn(
                        "relative p-2 transition-colors",
                        isScrolled ? "text-stone-900 hover:text-stone-600" : "text-white hover:text-stone-200"
                    )}>
                        <ShoppingBag className="w-5 h-5" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-amber-500 rounded-full" />
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className={cn(
                        "md:hidden z-50 p-2",
                        isScrolled || isMobileMenuOpen ? "text-stone-900" : "text-white"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                >
                    {[
                        ["Collection", "/collection"],
                        ["Story", "/story"],
                        ["Journal", "/blog"],
                        ["Contact", "/contact"],
                    ].map(([label, href]) => (
                        <Link
                            key={label}
                            href={href}
                            className="text-2xl font-serif text-stone-900"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {label}
                        </Link>
                    ))}
                </motion.div>
            )}
        </motion.header>
    )
}
