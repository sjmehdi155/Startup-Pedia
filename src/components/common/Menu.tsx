"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
    // Disable scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const menuLinks = [
        { name: "About Us", href: "/about-us" },
        { name: "Read", href: "/read" },
        { name: "Watch", href: "/watch" },
        { name: "Learn", href: "/learn" },
        { name: "Discuss", href: "/discuss" },
        { name: "Marketplace", href: "/marketplace" },
    ];

    const socialLinks = [
        { name: "Facebook", href: "https://facebook.com" },
        { name: "Instagram", href: "https://instagram.com" },
        { name: "Youtube", href: "https://youtube.com" },
        { name: "LinkedIn", href: "https://linkedin.com" },
    ];

    return (
        <div className="fixed inset-0 z-[100] flex flex-col bg-white overflow-hidden">
            {/* Background Texture (Marble-like) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <Image
                    src="/images/Hero left.png"
                    alt="Background Texture"
                    fill
                    className="object-cover"
                />
            </div>

            {/* Blue Blur Effect (Bottom Left) */}
            <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-[#BBDEFB] rounded-full blur-[120px] opacity-60 z-0 pointer-events-none transform -translate-x-1/4 translate-y-1/4 md:translate-x-0 md:translate-y-0" />

            {/* Header Area */}
            <div className="relative z-10 w-full pt-6">
                <Container>
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" onClick={onClose} className="flex items-center">
                            <Image
                                src="/images/logo header.png"
                                alt="Startup Pedia Logo"
                                width={220}
                                height={60}
                                className="object-contain"
                                priority
                            />
                        </Link>

                        {/* Close Icon */}
                        <button
                            onClick={onClose}
                            className="p-2 transition-transform hover:scale-110 text-slate-900"
                        >
                            <X size={32} strokeWidth={1.5} />
                        </button>
                    </div>
                </Container>
            </div>

            {/* Main Navigation Links */}
            <div className="relative z-10 flex-grow flex items-center justify-center py-12">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 text-center md:text-left">
                        {menuLinks.map((link, index) => (
                            <div key={link.name} className={`flex justify-center ${index >= 4 ? 'col-span-1 md:col-span-2' : ''}`}>
                                <Link
                                    href={link.href}
                                    onClick={onClose}
                                    className="text-[42px] font-medium text-slate-900 border-b-2 border-transparent hover:border-[#113768] transition-all duration-300"
                                >
                                    {link.name}
                                </Link>
                            </div>
                        ))}
                    </div>
                </Container>
            </div>

            {/* Social Links Footer */}
            <div className="relative z-10 py-12">
                <Container>
                    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-medium text-slate-600 hover:text-[#113768] transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </Container>
            </div>
        </div>
    );
};
