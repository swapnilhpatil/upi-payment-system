"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Smartphone, ShieldCheck, Zap, ArrowRight, Heart, type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 premium-gradient">
            <Smartphone className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">UPI Pay</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden md:flex">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button className="rounded-full px-6">Join Now</Button>
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="px-6 py-20 md:py-32 flex flex-col items-center text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20 mb-8 inline-block">
              Introducing Digital Freedom
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
              The Future of <span className="text-primary">Payments</span> is Here.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Experience lightning-fast, secure, and intuitive digital payments with UPI Pay. 
              Manage your wealth, send money, and track transactions with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="rounded-2xl px-10 h-16 text-lg group">
                  Create Free Account <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="rounded-2xl px-10 h-16 text-lg border-white/10 hover:bg-white/5">
                  Sign In to Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto border-t border-white/5">
          <FeatureCard 
            icon={ShieldCheck} 
            title="Ironclad Security" 
            description="Bank-grade encryption and 2FA protect every single transaction you make." 
          />
          <FeatureCard 
            icon={Zap} 
            title="Instant Transfers" 
            description="Money moves at the speed of light. No more waiting for bank processing times." 
          />
          <FeatureCard 
            icon={Smartphone} 
            title="Universal UPI" 
            description="Seamlessly connect with any bank account and pay any UPI ID instantly." 
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 text-center border-t border-white/5 mt-20">
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Antigravity Design System
        </p>
        <p className="text-xs text-muted-foreground/60 mt-2">
          &copy; 2025 UPI Pay. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: LucideIcon, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all group">
      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}
