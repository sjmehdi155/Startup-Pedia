"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Rocket } from 'lucide-react';
import { useState } from 'react';
import { Menu } from './Menu';
import { useAuth } from '@/context/AuthContext';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isLoggedIn } = useAuth();

    return (
        <nav className="absolute top-0 left-0 right-0 z-50 w-full bg-transparent py-6">
            <Container>
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/images/logo header.png"
                            alt="Startup Pedia Logo"
                            width={220}
                            height={60}
                            className="object-contain"
                            priority
                        />
                    </Link>

                    {/* Icons */}
                    <div className="flex items-center space-x-8 pr-4">
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            className="transition-transform hover:scale-105"
                        >
                            <Image
                                src="/icons/menu.png"
                                alt="Menu"
                                width={24}
                                height={24}
                                className="object-contain"
                            />
                        </button>
                        <Link href={isLoggedIn ? "/profile" : "/signin"} className="transition-transform hover:scale-105">
                            <Image
                                src="/icons/profile.png"
                                alt="User Profile"
                                width={24}
                                height={24}
                                className="object-contain"
                            />
                        </Link>
                    </div>
                </div>
            </Container>

            {/* Menu Popup */}
            <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </nav>
    );
};
