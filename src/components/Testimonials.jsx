import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Ana Victoria",
        location: "San Francisco",
        text: "Increíble servicio. Toby estaba súper estresado por las mudanzas y desde que pasea con ellos es otro perro. ¡Los reportes GPS me dan muchísima tranquilidad!",
        stars: 5,
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
        name: "Carlos Méndez",
        location: "Costa del Este",
        text: "El mejor equipo de Panamá. Son puntuales, profesionales y se nota que aman a los animales. Las fotos que mandan son de concurso.",
        stars: 5,
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
        name: "María José J.",
        location: "Paitilla",
        text: "Me salvó la vida. Por mi trabajo no podía sacarlo y ahora sé que está en las mejores manos. 100% recomendados.",
        stars: 5,
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-primary/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                        Lo que dicen los <span className="text-primary">Pet Parents</span>
                    </h2>
                    <div className="flex justify-center gap-1 text-secondary mb-4">
                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                        <span className="ml-2 font-bold text-slate-700">5.0 (200+ reseñas)</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="card bg-white flex-1 relative"
                        >
                            <Quote className="absolute top-6 right-6 text-slate-100" size={48} />
                            <div className="flex items-center gap-4 mb-6">
                                <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary" />
                                <div>
                                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                                    <p className="text-xs text-slate-500 uppercase tracking-tighter">{t.location}, Panamá</p>
                                </div>
                            </div>
                            <p className="text-slate-600 italic leading-relaxed">"{t.text}"</p>
                            <div className="flex gap-1 mt-4 text-secondary">
                                {[...Array(t.stars)].map((_, st) => <Star key={st} fill="currentColor" size={14} />)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
