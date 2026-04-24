"use client";

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Smartphone, LogOut, User, LayoutDashboard, History, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Transactions', href: '/transactions', icon: CreditCard },
    { label: 'History', href: '/transactions', icon: History },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
      <Link href="/dashboard" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform premium-gradient">
          <Smartphone className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">UPI Pay</span>
      </Link>

      <div className="hidden md:flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/10" 
                  : "text-muted-foreground hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        {user && (
          <div className="hidden sm:block text-right mr-2">
            <p className="text-xs text-muted-foreground">Welcome back,</p>
            <p className="text-sm font-bold">{user.name}</p>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={logout} className="rounded-full text-destructive hover:bg-destructive/10">
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </nav>
  );
};
