import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, Award, Heart, Shield, Dog } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
              El corazón detrás de <span className="text-primary">Paseos Perrijos</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              No solo somos paseadores. Somos un equipo apasionado por el bienestar animal en Ciudad de Panamá, unidos por una misión: darles a tus perrijos la vida activa y feliz que merecen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Storytelling Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Nuestra Historia: De una Necesidad a una Pasión</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Todo comenzó con <span className="font-bold text-primary">Bruno</span>, un Golden Retriever lleno de energía que vivía en un apartamento en San Francisco. Sus dueños, fundadores de Paseos Perrijos, se dieron cuenta de que el ritmo de la ciudad no les permitía darle los paseos de calidad que Bruno necesitaba.
                </p>
                <p>
                  Al no encontrar un servicio que ofreciera seguridad, reportes reales y, sobre todo, amor genuino, decidieron crearlo ellos mismos. Así nació Paseos Perrijos en 2022, empezando con un solo paseador y el compromiso inquebrantable de tratar a cada cliente como si fuera de la familia.
                </p>
                <p>
                  Hoy, hemos completado más de <span className="font-bold text-primary">5,000 paseos exitosos</span> y nos hemos convertido en la opción #1 para padres perrunos en Ciudad de Panamá.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Equipo de Paseos Perrijos" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4 text-primary">
                  <Award size={32} />
                  <div>
                    <div className="text-2xl font-bold text-slate-900">100%</div>
                    <div className="text-sm text-slate-500">Paseadores Certificados</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Stories (Proof of Success) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Historias de Éxito</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Cada perrijo tiene una personalidad única. Aquí te contamos cómo transformamos la vida de algunos de nuestros amigos.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                dog: "Max (Labrador)",
                issue: "Ansiedad extrema y destrozos en casa.",
                solution: "Plan de paseos individuales en Costa del Este enfocado en estimulación mental.",
                result: "Max ahora está tranquilo, su dueña ya no encuentra muebles mordidos y sus paseos son el mejor momento del día.",
                img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400&q=80"
              },
              {
                dog: "Luna (Snoozer)",
                issue: "Miedo a otros perros y al tráfico.",
                solution: "Socialización progresiva en rutas tranquilas de Clayton.",
                result: "Luna ha ganado una confianza increíble. Ya puede pasear cerca de otros perros sin ladrar y disfruta de los parques.",
                img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=400&q=80"
              }
            ].map((story, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="card bg-white p-0 overflow-hidden flex flex-col md:flex-row"
              >
                <div className="md:w-1/3">
                  <img src={story.img} alt={story.dog} className="w-full h-full object-cover h-48 md:h-full" />
                </div>
                <div className="p-8 md:w-2/3">
                  <div className="flex gap-1 text-secondary mb-3">
                    {[...Array(5)].map((_, s) => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{story.dog}</h3>
                  <div className="space-y-3 text-sm">
                    <p><span className="font-bold text-red-500 uppercase tracking-wider text-[10px]">El Problema:</span> {story.issue}</p>
                    <p><span className="font-bold text-primary uppercase tracking-wider text-[10px]">Nuestra Solución:</span> {story.solution}</p>
                    <p className="text-slate-900 border-l-4 border-primary pl-4 italic">"{story.result}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges & Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <Heart className="mx-auto" size={40} />
              <div className="text-3xl font-bold">+2,000</div>
              <div className="text-sm opacity-80 uppercase font-bold tracking-widest">Abrazos perrunos</div>
            </div>
            <div className="space-y-2">
              <Shield className="mx-auto" size={40} />
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm opacity-80 uppercase font-bold tracking-widest">Seguro de riesgos</div>
            </div>
            <div className="space-y-2">
              <Dog className="mx-auto" size={40} />
              <div className="text-3xl font-bold">+500</div>
              <div className="text-sm opacity-80 uppercase font-bold tracking-widest">Perrijos felices</div>
            </div>
            <div className="space-y-2">
              <Star className="mx-auto" size={40} />
              <div className="text-3xl font-bold">4.9/5</div>
              <div className="text-sm opacity-80 uppercase font-bold tracking-widest">Satisfacción</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 italic">
            ¿Quieres que tu perro sea nuestra próxima historia de éxito?
          </h2>
          <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '50760000000'}`} className="btn btn-primary text-xl px-12 py-5 shadow-2xl">
            ¡Conversemos por WhatsApp!
          </a>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
