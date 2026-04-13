"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, Gamepad2, Users, Trophy } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative overflow-hidden py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-8 text-center">
                <div className="mx-auto max-w-3xl space-y-6">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                        اجعل وقت العائلة{" "}
                        <span className="text-primary bg-clip-text">أكثر متعة وحماسًا!</span>
                    </h1>
                    <p className="mx-auto max-w-xl text-lg text-muted-foreground sm:text-xl">
                        أول نظام متكامل للمسابقات والتحديات العائلية. اختبر معلوماتك، نافس عائلتك، واصنع ذكريات لا تُنسى.
                    </p>
                    <div className="flex flex-col flex-wrap justify-center gap-4 sm:flex-row">
                        <Button size="lg" className="h-12 px-8 text-base" asChild>
                            <Link href="/signup">
                                ابدأ الآن مجانًا
                                <ArrowLeft className="mr-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
                            <Link href="#how-it-works">كيف يعمل النظام؟</Link>
                        </Button>
                    </div>
                </div>

                <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
                    <div className="flex flex-col items-center space-y-2 rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
                        <div className="rounded-full bg-primary/10 p-3 text-primary">
                            <Users className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">تحديات جماعية</h3>
                        <p className="text-sm text-muted-foreground">شارك مع عائلتك في تحديات تفاعلية مباشرة</p>
                    </div>
                    <div className="flex flex-col items-center space-y-2 rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
                        <div className="rounded-full bg-primary/10 p-3 text-primary">
                            <Gamepad2 className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">أسئلة متنوعة</h3>
                        <p className="text-sm text-muted-foreground">آلاف الأسئلة في مختلف المجالات تناسب كل الأعمار</p>
                    </div>
                    <div className="flex flex-col items-center space-y-2 rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md">
                        <div className="rounded-full bg-primary/10 p-3 text-primary">
                            <Trophy className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">نظام مكافآت</h3>
                        <p className="text-sm text-muted-foreground">اجمع النقاط واربح جوائز وتصنيفات برونزية وذهبية</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
