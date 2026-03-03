import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Linkedin, Youtube, Instagram } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-[#113768] text-white pt-[24px] pb-[24px] mt-0">
            <Container>
                <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-8">
                    {/* Left Column - Brand */}
                    <div className="space-y-[24px]">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Image
                                src="/images/logo footer.png"
                                alt="Startup Pedia Logo"
                                width={220}
                                height={60}
                                className="object-contain"
                            />
                        </div>
                        <p className="text-blue-100/90 text-sm max-w-sm pt-0">
                            All about Startups, SMBs and MSMEs
                        </p>
                        {/* Social Icons */}
                        <div className="flex space-x-4 pt-0">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00B3DF] transition-colors text-white">
                                <span className="font-bold text-sm">f</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00B3DF] transition-colors text-white">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00B3DF] transition-colors text-white">
                                <Youtube size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#00B3DF] transition-colors text-white">
                                <Instagram size={18} />
                            </a>
                        </div>
                        <p className="text-[11px] text-white/50 pt-0">
                            © 2022 Startup Pedia. All Rights Reserved
                        </p>
                    </div>

                    {/* Right Columns container */}
                    <div className="flex flex-col sm:flex-row gap-12 md:gap-24">
                        <div className="space-y-4">
                            <h4 className="font-bold text-lg mb-6">About</h4>
                            <ul className="space-y-3 text-[12px] text-[#D0D0D0]">
                                <li><Link href="/about-us" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">About Us</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Contact Us</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Join Our team</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Refund Policy</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Privacy Policy</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Terms & Conditions</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-bold text-lg mb-6">Quick Link</h4>
                            <ul className="space-y-3 text-[12px] text-[#D0D0D0]">
                                <li><Link href="/read" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Read Stories</Link></li>
                                <li><Link href="/watch" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Watch Stories</Link></li>
                                <li><Link href="/learn" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Learn Courses</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Workshops</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Startups</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Advertise With Us</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Career</Link></li>
                                <li><Link href="#" className="hover:text-white flex items-center before:content-['•'] before:mr-3 before:text-[#00B3DF] before:text-lg">Become Our Partner</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
