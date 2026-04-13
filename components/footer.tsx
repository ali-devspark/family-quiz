"use client";

import Link from "next/link";
import { Trophy, Facebook, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container mx-auto px-4 py-12 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Trophy className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold tracking-tight">تحديات العائلة</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            المنصة رقم #1 للتحديات والمسابقات العائلية في الوطن العربي. غايتنا هي جمع العائلات وتنمية مهاراتهم في قالب ممتع.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">روابط سريعة</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#features" className="hover:text-primary transition-colors">المميزات</Link></li>
                            <li><Link href="#pricing" className="hover:text-primary transition-colors">الأسعار</Link></li>
                            <li><Link href="#how-it-works" className="hover:text-primary transition-colors">كيف يعمل</Link></li>
                            <li><Link href="/blog" className="hover:text-primary transition-colors">المدونة</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">الدعم</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/help" className="hover:text-primary transition-colors">مركز المساعدة</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">سياسة الخصوصية</Link></li>
                            <li><Link href="/terms" className="hover:text-primary transition-colors">شروط الخدمة</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">اتصل بنا</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">تابعنا</h4>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
                                <Twitter className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
                                <Mail className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} تحديات العائلة. جميع الحقوق محفوظة.</p>
                </div>
            </div>
        </footer>
    );
}
