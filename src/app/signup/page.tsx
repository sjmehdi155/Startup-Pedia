"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useAuth } from "@/context/AuthContext";

export default function SignUpPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState<Partial<typeof formData>>({});
    const { login } = useAuth();
    const router = useRouter();

    const validate = () => {
        const newErrors: Partial<typeof formData> = {};
        if (!formData.firstName) newErrors.firstName = "First name is required";
        if (!formData.lastName) newErrors.lastName = "Last name is required";
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Passwords do not match";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            login({
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
            });
            router.push("/profile");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center bg-white pt-24 pb-12">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[240px] items-center py-12">
                    {/* Form Section */}
                    <div className="w-full lg:w-[480px] mx-auto lg:mx-0">
                        <div className="bg-white p-[40px] rounded-2xl shadow-xl border border-slate-100 min-h-[490px] flex flex-col">
                            <h1 className="text-3xl font-semibold text-[#113768] mb-8">Sign Up</h1>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Input
                                            id="firstName"
                                            placeholder="First Name"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className={errors.firstName ? "border-red-500 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.firstName && (
                                            <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Input
                                            id="lastName"
                                            placeholder="Last Name"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className={errors.lastName ? "border-red-500 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.lastName && (
                                            <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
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
                                        value={formData.password}
                                        onChange={handleChange}
                                        className={errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}
                                    />
                                    {errors.password && (
                                        <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className={errors.confirmPassword ? "border-red-500 focus-visible:ring-red-500" : ""}
                                    />
                                    {errors.confirmPassword && (
                                        <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
                                    )}
                                </div>

                                <Button type="submit" className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300">
                                    Sign Up
                                </Button>
                            </form>

                            <div className="mt-8 text-center">
                                <p className="text-slate-600">
                                    Already have an account?{" "}
                                    <Link
                                        href="/signin"
                                        className="text-[#113768] font-semibold hover:underline decoration-2 underline-offset-4"
                                    >
                                        Sign In
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Illustration Section */}
                    <div className="hidden lg:flex justify-end items-center">
                        <div className="relative w-full max-w-lg aspect-square">
                            <Image
                                src="/images/Sign Up.png"
                                alt="Sign Up Illustration"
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
