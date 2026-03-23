import React from 'react';
import { motion } from 'framer-motion';
import { Download, Send } from 'lucide-react';

const LeadMagnet = () => {
    return (
        <section className="py-24 bg-white container mx-auto px-4">
            <div className="relative rounded-[3rem] overflow-hidden bg-primary-dark text-white p-8 md:p-16 lg:p-24 shadow-2xl">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

                <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                            ¿Vives en apartamentos en Panamá?
                        </h2>
                        <p className="text-xl text-primary-light/80 mb-8 leading-relaxed">
                            Descarga gratis nuestra <span className="font-bold text-white uppercase italic">"Guía de Supervivencia para Perrijos"</span>. Consejos expertos para que tu perro viva feliz en la ciudad.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {["Mejores parques en Ciudad de Panamá", "Tips para combatir el calor tropical", "Socialización en espacios reducidos"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs">✓</div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl p-8 shadow-xl text-slate-900"
                    >
                        <h3 className="text-2xl font-bold mb-6 text-center">¡Enviámela ahora!</h3>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1 pl-4">Nombre de tu Perrijo</label>
                                <input
                                    type="text"
                                    placeholder="Ej: Max"
                                    className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-500 mb-1 pl-4">Tu WhatsApp</label>
                                <input
                                    type="tel"
                                    placeholder="+507 ..."
                                    className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-primary w-full py-5 text-lg shadow-primary/30"
                            >
                                Descargar Guía Gratis <Download size={20} />
                            </button>
                            <p className="text-[10px] text-center text-slate-400 mt-4 leading-normal">
                                Al hacer clic, aceptas recibir la guía y ofertas exclusivas de Paseos Perrijos. Odiamos el spam tanto como tú.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default LeadMagnet;
