"use client";

import { Brain, Heart, Zap, Shield, Sparkles, Clock } from "lucide-react";

const features = [
    {
        title: "تنمية الذكاء",
        description: "أسئلة مصممة بعناية لتناسب مختلف الفئات العمرية وتنمي مهارات التفكير.",
        icon: Brain,
    },
    {
        title: "ترابط عائلي",
        description: "استمتع بأوقات مليئة بالضحك والمنافسة الشريفة مع أحبائك.",
        icon: Heart,
    },
    {
        title: "سرعة وسهولة",
        description: "واجهات سريعة وتصميم بسيط يسهل استخدامه من قبل الأطفال والكبار.",
        icon: Zap,
    },
    {
        title: "بيئة آمنة",
        description: "محتوى مراقب ومناسب للقيم العائلية لضمان تجربة آمنة للجميع.",
        icon: Shield,
    },
    {
        title: "تحديات متجددة",
        description: "يتم إضافة أسئلة وتحديات جديدة يومياً لنضمن لك عدم الملل.",
        icon: Sparkles,
    },
    {
        title: "تغطية شاملة",
        description: "تاريخ، علوم، ثقافة، رياضة، وأكثر من ذلك بكثير في مكان واحد.",
        icon: Clock,
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-8">
                <div className="text-center space-y-4 mb-20">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">لماذا تختار تحديات العائلة؟</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        نحن نقدم لك الحل المتكامل لتحويل التجمعات العادية إلى ذكريات استثنائية
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <div key={index} className="group relative">
                            <div className="absolute -inset-2 rounded-lg bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
                            <div className="relative flex flex-col items-center text-center space-y-4">
                                <div className="rounded-full bg-primary/10 p-4 text-primary transition-transform group-hover:scale-110">
                                    <feature.icon className="h-8 w-8" />
                                </div>
                                <h3 className="text-xl font-bold">{feature.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
