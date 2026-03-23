import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "¿Qué pasa si llueve en Panamá?",
        answer: "Estamos acostumbrados al clima tropical. Si es una lluvia ligera, paseamos con equipo impermeable. Si es tormenta eléctrica o lluvia torrencial, reprogramamos el paseo sin costo adicional para garantizar la seguridad de tu perrijo."
    },
    {
        question: "¿En qué zonas de Ciudad de Panamá operan?",
        answer: "Nuestra cobertura principal incluye San Francisco, Paitilla, Punta Pacífica, Costa del Este, Bella Vista, El Cangrejo y Clayton. Si estás cerca, contáctanos para ver disponibilidad."
    },
    {
        question: "¿Cómo sé que mi perro está seguro?",
        answer: "Todos nuestros paseadores están certificados en primeros auxilios caninos. Además, usamos arneses de seguridad de doble sujeción y enviamos reportes GPS en tiempo real para que veas la ruta exacta."
    },
    {
        question: "¿Qué tipos de paseos ofrecen?",
        answer: "Ofrecemos paseos individuales para perros que necesitan atención 1 a 1, y paseos grupales (máximo 4 perros) para socialización. La duración estándar es de 45 a 60 minutos."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section id="faq" className="py-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">
                        Preguntas Frecuentes
                    </h2>
                    <p className="text-lg text-slate-600">
                        Todo lo que necesitas saber sobre pasear perros en Panamá con nosotros.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                            <button
                                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors text-left"
                            >
                                <div className="flex gap-4 items-center">
                                    <HelpCircle className="text-primary hidden sm:block" size={24} />
                                    <span className="font-bold text-lg text-slate-800">{faq.question}</span>
                                </div>
                                <ChevronDown
                                    className={`text-slate-400 transition-transform duration-300 ${activeIndex === i ? 'rotate-180' : ''}`}
                                    size={20}
                                />
                            </button>

                            <AnimatePresence>
                                {activeIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden bg-slate-50"
                                    >
                                        <div className="p-6 text-slate-600 leading-relaxed border-t border-slate-100">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
