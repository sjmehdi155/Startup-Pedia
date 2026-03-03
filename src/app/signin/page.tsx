"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useAuth } from "@/context/AuthContext";

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const { login } = useAuth();
    const router = useRouter();

    const validate = () => {
        const newErrors: { email?: string; password?: string } = {};
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Email is invalid";
        }
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            login({ firstName: "", lastName: "", email });
            router.push("/profile");
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center bg-white pt-24 pb-12">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[240px] items-center py-12">
                    {/* Form Section */}
                    <div className="w-full lg:w-[480px] mx-auto lg:mx-0">
                        <div className="bg-white h-[490px] p-[40px] rounded-2xl shadow-xl border border-slate-100 flex flex-col">
                            <h1 className="text-3xl font-semibold text-[#113768] mb-8">Sign In</h1>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}
                                    />
                                    <div className="flex justify-end">
                                        <Link
                                            href="/forgot-password"
                                            className="text-xs font-medium text-[#113768] hover:underline decoration-2 underline-offset-4 transition-all"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    {errors.password && (
                                        <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                                    )}
                                </div>

                                <Button type="submit" className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300">
                                    Sign In
                                </Button>
                            </form>

                            <div className="mt-8 text-center">
                                <p className="text-slate-600">
                                    Don't have an account?{" "}
                                    <Link
                                        href="/signup"
                                        className="text-[#113768] font-semibold hover:underline decoration-2 underline-offset-4"
                                    >
                                        Sign Up
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Illustration Section */}
                    <div className="hidden lg:flex justify-end items-center">
                        <div className="relative w-full max-w-lg aspect-square">
                            <Image
                                src="/images/Sign In.png"
                                alt="Sign In Illustration"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
