"use client";

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn, formatCurrency, formatDate, mapBackendTransaction } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import {
  Send,
  ArrowDownLeft,
  Plus,
  Receipt,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  History,
  type LucideIcon,
  // Search
} from 'lucide-react';
import api from '@/services/api';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { TransactionViewModel, BackendTransaction } from '../../types/api';

type Transaction = TransactionViewModel;

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get('/transactions/history');
        const rawTransactions: BackendTransaction[] = response.data.data;
        const mapped = rawTransactions.map((tx) => mapBackendTransaction(tx, user?.id || ''));
        setTransactions(mapped.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
      } finally {
        setFetching(false);
      }
    };

    if (user) {
      fetchHistory();
    }
  }, [user]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-6 md:px-12">
      <Navbar />

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Section */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
            <p className="text-muted-foreground">Manage your wallet and track payments.</p>
          </div>
          {!user?.hasMPinSet && (
            <Link href="/profile">
              <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-2 rounded-xl flex items-center gap-2 animate-pulse">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">MPIN Not Set. Configure Profile!</span>
              </div>
            </Link>
          )}
        </section>

        {/* Top Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Balance Card */}
          <Card className="lg:col-span-2 premium-card p-8 items-center justify-between flex text-white relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-wider">Wallet Balance</p>
                <p className="text-5xl font-black mt-1 tracking-tight">
                  {formatCurrency(user?.balance || 0)}
                </p>
              </div>
              <div className="flex gap-4">
                <Button variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-md">
                  <Plus className="mr-2 w-4 h-4" /> Add Money
                </Button>
                <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-xl shadow-primary/20">
                  <Send className="mr-2 w-4 h-4" /> Send Money
                </Button>
              </div>
            </div>
            <div className="hidden md:block relative z-10 text-right">
              <div className="glass p-6 rounded-2xl inline-block text-left">
                <p className="text-white/70 text-[10px] uppercase font-bold">Your UPI ID</p>
                <p className="text-lg font-bold">{user?.upiId}</p>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute right-[-5%] bottom-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </Card>

          {/* Quick Stats/Actions Card */}
          <Card className="glass-dark border-white/5 flex flex-col justify-between">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <ActionButton icon={Receipt} label="Pay Bills" />
              <ActionButton icon={ArrowDownLeft} label="Request" />
              <ActionButton icon={History} label="History" />
              <ActionButton icon={Plus} label="Top-up" />
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-xl font-bold">Recent Transactions</h2>
            <Link href="/transactions" className="text-sm font-medium text-primary hover:underline flex items-center">
              View All <ChevronRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {fetching ? (
              <div className="h-64 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : transactions.length > 0 ? (
              transactions.map((tx, idx) => (
                <TransactionItem key={tx.id} tx={tx} index={idx} />
              ))
            ) : (
              <div className="bg-card/50 border border-border/50 rounded-2xl p-12 text-center">
                <p className="text-muted-foreground">No transactions found.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function ActionButton({ icon: Icon, label }: { icon: LucideIcon, label: string }) {
  return (
    <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-3xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all active:scale-95 group">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground group-hover:text-white transition-colors">{label}</span>
    </button>
  );
}

function TransactionItem({ tx, index }: { tx: Transaction, index: number }) {
  const isDebit = tx.type === 'debit';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group flex items-center justify-between p-4 rounded-3xl bg-card border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center",
          isDebit ? "bg-destructive/10 text-destructive" : "bg-emerald-500/10 text-emerald-500"
        )}>
          {isDebit ? <ArrowDownLeft className="w-6 h-6 rotate-180" /> : <ArrowDownLeft className="w-6 h-6" />}
        </div>
        <div>
          <p className="font-bold text-base">{tx.description}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-muted-foreground">{formatDate(tx.date)}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <div className="flex items-center gap-1">
              {tx.status === 'Success' ? (
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              ) : (
                <Clock className="w-3 h-3 text-amber-500" />
              )}
              <span className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">{tx.status}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text-right">
        <p className={cn(
          "text-lg font-black tracking-tighter",
          isDebit ? "text-white" : "text-emerald-500"
        )}>
          {isDebit ? '-' : '+'} {formatCurrency(tx.amount)}
        </p>
      </div>
    </motion.div>
  );
}
