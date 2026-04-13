"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
    {
        name: "المجانية",
        price: "0",
        description: "مثالية لتجربة النظام مع العائلة",
        features: [
            "5 مسابقات في الشهر",
            "تحديات فردية بسيطة",
            "دعم فني عبر البريد",
            "لوحة صدارة محدودة",
        ],
        buttonText: "ابدأ مجانًا",
        variant: "outline" as const,
    },
    {
        name: "العائلية بلس",
        price: "29",
        description: "الخيار الأمثل للعائلات النشطة",
        features: [
            "مسابقات غير محدودة",
            "تحديات جماعية مباشرة",
            "نظام مكافآت ونقاط",
            "دعم فني سريع",
            "إحصائيات التقدم للعائلة",
        ],
        buttonText: "اشترك الآن",
        variant: "default" as const,
        popular: true,
    },
    {
        name: "الاحترافية",
        price: "79",
        description: "للمنافسات الكبرى والمناسبات",
        features: [
            "كل مميزات العائلية بلس",
            "تخصيص كامل للأسئلة",
            "ربط مع شاشات خارجية",
            "مدير حساب خاص",
            "تحليلات أداء متقدمة",
        ],
        buttonText: "تواصل معنا",
        variant: "outline" as const,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 lg:py-32 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-8">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">خطط الاشتراك</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        اختر الخطة المناسبة لاحتياجات عائلتك وابدأ المنافسة اليوم
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <Card key={index} className={`relative flex flex-col ${plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border'}`}>
                            {plan.popular && (
                                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1">
                                    الأكثر شيوعًا
                                </Badge>
                            )}
                            <CardHeader className="text-center">
                                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                                <CardDescription>{plan.description}</CardDescription>
                                <div className="mt-4">
                                    <span className="text-4xl font-bold">${plan.price}</span>
                                    <span className="text-muted-foreground">/شهريًا</span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <ul className="space-y-3 text-sm">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <Check className="h-4 w-4 text-primary shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" variant={plan.variant}>
                                    {plan.buttonText}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
