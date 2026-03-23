import React from 'react';
import { motion } from 'framer-motion';
import { Map, Thermometer, Camera, CalendarCheck } from 'lucide-react';

const benefits = [
    {
        icon: <Map className="text-primary" size={32} />,
        title: "Rutas Pro",
        description: "Diseñamos rutas seguras y estimulantes en San Francisco, Paitilla, Costa del Este y más."
    },
    {
        icon: <Thermometer className="text-secondary" size={32} />,
        title: "Clima Controlado",
        description: "Monitoreamos la temperatura y humedad. Si llueve fuerte, reprogramamos para su seguridad."
    },
    {
        icon: <Camera className="text-accent" size={32} />,
        title: "Fotos y Videos",
        description: "Recibe actualizaciones multimedia de cada paseo directamente a tu WhatsApp."
    },
    {
        icon: <CalendarCheck className="text-primary" size={32} />,
        title: "Planes Flexibles",
        description: "Paseos diarios, semanales o esporádicos. Nos adaptamos a tu ritmo de vida."
    }
];

const Benefits = () => {
    return (
        <section id="beneficios" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                        Beneficios que hacen la <span className="text-primary">diferencia</span>
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        No solo paseamos perros, cuidamos a los miembros más importantes de tu familia con estándares internacionales.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="card group hover:border-primary/50 transition-colors"
                        >
                            <div className="mb-4 p-3 bg-slate-50 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                                {benefit.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
