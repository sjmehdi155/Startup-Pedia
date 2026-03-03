"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        if (!email) {
            setError("Email is required");
            return false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Email is invalid");
            return false;
        }
        setError("");
        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log("Reset link requested for:", email);
            setIsSubmitted(true);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center bg-white pt-24 pb-12">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[240px] items-center py-12">
                    {/* Form Section */}
                    <div className="w-full lg:w-[480px] mx-auto lg:mx-0">
                        <div className="bg-white h-[490px] p-[40px] rounded-2xl shadow-xl border border-slate-100 flex flex-col">
                            <h1 className="text-3xl font-semibold text-[#113768] mb-8">
                                {isSubmitted ? "Check Email" : "Forgot Password"}
                            </h1>

                            {isSubmitted ? (
                                <div className="space-y-6 flex-grow flex flex-col justify-center text-center">
                                    <p className="text-slate-600">
                                        We've sent a password reset link to <br />
                                        <span className="font-semibold text-slate-900">{email}</span>
                                    </p>
                                    <Button
                                        onClick={() => setIsSubmitted(false)}
                                        className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300"
                                    >
                                        Resend Link
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6 flex-grow flex flex-col justify-center">
                                    <p className="text-slate-600 mb-2">
                                        Enter your email adress and we will send you a link to reset your password.
                                    </p>
                                    <div className="space-y-2">
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className={error ? "border-red-500 focus-visible:ring-red-500" : ""}
                                        />
                                        {error && (
                                            <p className="text-xs text-red-500 mt-1">{error}</p>
                                        )}
                                    </div>

                                    <Button type="submit" className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300">
                                        Send Link
                                    </Button>
                                </form>
                            )}

                            <div className="mt-8 text-center pt-4">
                                <Link
                                    href="/signin"
                                    className="text-[#113768] font-semibold hover:underline decoration-2 underline-offset-4"
                                >
                                    Back to Sign In
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Illustration Section */}
                    <div className="hidden lg:flex justify-end items-center">
                        <div className="relative w-full max-w-lg aspect-square">
                            <Image
                                src="/images/Sign In.png"
                                alt="Forgot Password Illustration"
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
