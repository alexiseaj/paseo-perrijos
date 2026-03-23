import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Clock } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background patterns */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-primary-dark uppercase bg-primary/10 rounded-full">
                            🐶 Líderes en Ciudad de Panamá
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                            Tu perro feliz, <span className="text-primary italic">tú sin culpas.</span><br />
                            Pasear perros en Panamá con expertos.
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                            Ahorra tiempo y elimina el estrés. Recibe reportes GPS en tiempo real, fotos y videos de cada aventura. ¡El paseo que tu perrijo merece!
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
                            <motion.a
                                href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '50760000000'}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn btn-primary text-lg px-10 relative overflow-hidden group"
                            >
                                <span className="relative z-10">Agendar mi primer paseo</span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <motion.div
                                    className="absolute inset-0 rounded-full border-4 border-primary/50"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            </motion.a>
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                                <ShieldCheck size={18} className="text-primary" />
                                Seguro de accidentes incluido
                            </p>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-100">
                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold text-slate-900">+500</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Perros Felices</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold text-slate-900">4.9/5</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Calificación</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold text-slate-900">100%</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Seguro GPS</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative lg:ml-10"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                            <img
                                src="https://images.unsplash.com/photo-1551730459-92db2a308d6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Pasear perros en Panamá"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Floating elements */}
                        <motion.div
                            className="absolute -top-6 -right-6 p-4 bg-white rounded-2xl shadow-xl z-20 hidden md:block"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Ubicación Actual</div>
                                    <div className="text-sm font-bold">San Francisco, Panamá</div>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute -bottom-6 -left-6 p-4 bg-white rounded-2xl shadow-xl z-20 hidden md:block"
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Próximo Paseo</div>
                                    <div className="text-sm font-bold">En 15 minutos</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
