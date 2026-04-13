"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
                <div className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold tracking-tight">تحديات العائلة</span>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="#features" className="transition-colors hover:text-primary">
                        المميزات
                    </Link>
                    <Link href="#pricing" className="transition-colors hover:text-primary">
                        الأسعار
                    </Link>
                    <Link href="#how-it-works" className="transition-colors hover:text-primary">
                        كيف يعمل
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/login">تسجيل الدخول</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/signup">اشترك الآن</Link>
                    </Button>
                </div>
            </div>
        </nav>
    );
}
