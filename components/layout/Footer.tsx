import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="space-y-4">
                        <h3 className="text-white text-lg font-serif font-bold">LUXOR</h3>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Redefining luxury through precision engineering and timeless design.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4">Collection</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-white transition-colors">Chronographs</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Automatic</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Limited Edition</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-white transition-colors">Our Story</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Journal</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4">Follow Us</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <p>&copy; 2026 Luxor Watches. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
