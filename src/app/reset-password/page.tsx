"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ResetPasswordPage() {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = () => {
        const newErrors: { password?: string; confirmPassword?: string } = {};
        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (confirmPassword !== password) {
            newErrors.confirmPassword = "Passwords do not match";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log("Password reset successful");
            setIsSuccess(true);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center bg-white pt-24 pb-12">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-[240px] items-center py-12">
                    {/* Form Section */}
                    <div className="w-full lg:w-[480px] mx-auto lg:mx-0">
                        <div className="bg-white min-h-[490px] p-[40px] rounded-2xl shadow-xl border border-slate-100 flex flex-col justify-center">
                            <h1 className="text-3xl font-semibold text-[#113768] mb-8">
                                {isSuccess ? "Password Reset" : "Reset Password"}
                            </h1>

                            {isSuccess ? (
                                <div className="space-y-6 text-center">
                                    <p className="text-slate-600">
                                        Your password has been successfully reset. <br />
                                        You can now sign in with your new password.
                                    </p>
                                    <Button
                                        onClick={() => router.push("/signin")}
                                        className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300"
                                    >
                                        Go to Sign In
                                    </Button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="Enter new password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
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
                                            placeholder="Confirm new password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className={errors.confirmPassword ? "border-red-500 focus-visible:ring-red-500" : ""}
                                        />
                                        {errors.confirmPassword && (
                                            <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
                                        )}
                                    </div>

                                    <Button type="submit" className="w-full bg-[#113768] hover:bg-[#142944] py-6 text-lg font-semibold rounded-full transition-all duration-300">
                                        Reset Password
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Illustration Section */}
                    <div className="hidden lg:flex justify-end items-center">
                        <div className="relative w-full max-w-lg aspect-square">
                            <Image
                                src="/images/Sign Up.png"
                                alt="Reset Password Illustration"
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
