import React from 'react';
import { motion } from 'framer-motion';
import { Frown, Smile, XCircle, CheckCircle2 } from 'lucide-react';

const PainAgitation = () => {
    return (
        <section id="antes-despues" className="py-24 bg-slate-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                        No dejes que el aburrimiento <br className="hidden md:block" />
                        <span className="text-red-500">destruya la paz en tu hogar</span>
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Un perro sin pasear es un perro estresado. Comparamos lo que vive tu perrijo sin nosotros vs lo que vivirá siendo parte de nuestra manada.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 relative">
                    {/* Connector line for desktop */}
                    <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-slate-200 -translate-x-1/2 z-0" />

                    {/* Before Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="card border-red-100 bg-white relative z-10"
                    >
                        <div className="flex items-center gap-3 mb-6 text-red-500">
                            <Frown size={32} />
                            <h3 className="text-2xl font-bold">Antes (Perro estresado)</h3>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Muebles mordidos y destrozos por ansiedad.",
                                "Ladridos excesivos por falta de estímulo.",
                                "Tristeza y apatía al quedarse solo todo el día.",
                                "Mala conducta y exceso de energía acumulada."
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-slate-600">
                                    <XCircle className="text-red-400 shrink-0 mt-1" size={20} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* After Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="card border-primary-100 bg-white relative z-10"
                    >
                        <div className="flex items-center gap-3 mb-6 text-primary">
                            <Smile size={32} />
                            <h3 className="text-2xl font-bold">Después (Perro equilibrado)</h3>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Llega a casa cansado y relajado.",
                                "Socialización positiva con otros perros.",
                                "Menos estrés y mejor salud física.",
                                "Dormirá profundamente mientras tú trabajas."
                            ].map((item, i) => (
                                <li key={i} className="flex gap-3 text-slate-600">
                                    <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-slate-500 italic font-medium">
                        "Un perro cansado es un perro feliz." — Proverbio perruno.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PainAgitation;
