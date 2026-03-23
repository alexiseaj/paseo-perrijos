import React from 'react';
import { NavHashLink } from 'react-router-hash-link';
import { Dog, Instagram, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-primary rounded-xl text-white">
                                <Dog size={24} />
                            </div>
                            <span className="text-2xl font-bold">Paseos Perrijos</span>
                        </div>
                        <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
                            Cuidamos y paseamos a tu mejor amigo en la Ciudad de Panamá. Profesionales certificados, reportes GPS y mucho amor animal.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '50760000000'}`} className="p-3 bg-slate-800 rounded-full hover:bg-primary transition-colors">
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Navegación</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><NavHashLink smooth to="/#beneficios" className="hover:text-white transition-colors">Servicios</NavHashLink></li>
                            <li><NavHashLink smooth to="/sobre-nosotros" className="hover:text-white transition-colors">Sobre Nosotros</NavHashLink></li>
                            <li><NavHashLink smooth to="/#faq" className="hover:text-white transition-colors">Preguntas Frecuentes</NavHashLink></li>
                            <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-lg mb-6">Cobertura Panamá</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li>📍 San Francisco</li>
                            <li>📍 Costa del Este</li>
                            <li>📍 Paitilla & Punta Pacífica</li>
                            <li>📍 Bella Vista & Marbella</li>
                            <li>📍 El Cangrejo</li>
                            <li>📍 Clayton</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-10 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Paseos Perrijos Panamá. Todos los derechos reservados. Diseñado para amantes de los perros.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
