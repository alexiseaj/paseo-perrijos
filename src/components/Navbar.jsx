import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import { Dog, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const navLinks = [
        { name: 'Servicios', path: '/#beneficios' },
        { name: 'Antes & Después', path: '/#antes-despues' },
        { name: 'Sobre Nosotros', path: '/sobre-nosotros' },
        { name: 'FAQ', path: '/#faq' },
    ];

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
                        <div className="p-2 bg-primary rounded-xl text-white">
                            <Dog size={24} />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-dark to-primary bg-clip-text text-transparent">
                            Paseos Perrijos
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <NavHashLink
                                key={link.name}
                                smooth
                                to={link.path}
                                className="text-slate-600 hover:text-primary transition-colors font-medium"
                                activeClassName="text-primary font-bold"
                            >
                                {link.name}
                            </NavHashLink>
                        ))}
                        <a
                            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '50760000000'}`}
                            className="btn btn-primary"
                        >
                            Agendar ahora
                        </a>
                    </div>

                    <div className="md:hidden">
                        <button onClick={toggleMenu} className="text-slate-600 p-2">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-300">
                    <div className="px-4 pt-2 pb-6 space-y-4">
                        {navLinks.map((link) => (
                            <NavHashLink
                                key={link.name}
                                smooth
                                to={link.path}
                                onClick={closeMenu}
                                className="block py-2 text-slate-600 font-medium"
                                activeClassName="text-primary font-bold"
                            >
                                {link.name}
                            </NavHashLink>
                        ))}
                        <a
                            href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '50760000000'}`}
                            className="btn btn-primary w-full"
                        >
                            Agendar ahora
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
