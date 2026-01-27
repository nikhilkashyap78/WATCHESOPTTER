"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Contact() {
    return (
        <section className="py-24 bg-stone-100" id="contact">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-stone-900">Visit Our Boutique</h2>
                            <div className="w-24 h-1 bg-amber-500 mb-8" />
                            <p className="text-stone-600 text-lg leading-relaxed max-w-md">
                                Experience the precision and elegance of Luxor timepieces in person/ Our dedicated concierge team is ready to assist you with a private viewing.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-full shadow-sm text-amber-600">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-stone-900 text-lg">Location</h3>
                                    <p className="text-stone-600">123 Luxury Avenue<br />Beverly Hills, CA 90210</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-full shadow-sm text-amber-600">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-stone-900 text-lg">Phone</h3>
                                    <p className="text-stone-600">+1 (310) 555-0123</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-full shadow-sm text-amber-600">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-stone-900 text-lg">Email</h3>
                                    <p className="text-stone-600">concierge@luxorwatches.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-full shadow-sm text-amber-600">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-serif font-bold text-stone-900 text-lg">Hours</h3>
                                    <p className="text-stone-600">Mon-Sat: 10am - 8pm<br />Sun: By Appointment</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[600px] bg-stone-200 rounded-lg overflow-hidden relative"
                    >
                        {/* Placeholder for Map or Boutique Image */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152203584424!2d-118.40035632362147!3d34.0683606733279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1709600000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) contrast(1.2)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div className="absolute inset-0 pointer-events-none border-stone-900/10 border-4 rounded-lg mix-blend-multiply"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
