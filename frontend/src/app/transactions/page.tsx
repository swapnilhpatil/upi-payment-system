"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import {
  Card,
  // CardContent, CardHeader, CardTitle
} from '@/components/ui/Card';
import { formatCurrency, formatDate, mapBackendTransaction } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import {
  ArrowDownLeft,
  Search,
  CheckCircle2,
  Clock,
  Download,
  Calendar,
  // type LucideIcon
} from 'lucide-react';
import api from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TransactionViewModel, BackendTransaction } from '../../types/api';

type Transaction = TransactionViewModel;

export default function TransactionsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [fetching, setFetching] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'credit' | 'debit'>('all');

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
        setTransactions(mapped);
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

  const filteredTransactions = useMemo(() => {
    let result = transactions;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(tx =>
        tx.description.toLowerCase().includes(q) ||
        tx.recipientUpiId?.toLowerCase().includes(q) ||
        tx.senderUpiId?.toLowerCase().includes(q)
      );
    }
    if (filterType !== 'all') {
      result = result.filter(tx => tx.type === filterType);
    }
    return result;
  }, [searchQuery, filterType, transactions]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-6 md:px-12">
      <Navbar />

      <div className="max-w-5xl mx-auto space-y-8">
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black tracking-tighter">Transaction Ledger</h1>
            <p className="text-muted-foreground mt-1">Review all your past and pending payments.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all font-bold text-sm uppercase tracking-widest">
            <Download className="w-4 h-4 text-primary" />
            Download PDF
          </button>
        </section>

        {/* Filters and Search */}
        <Card glass className="p-4 flex flex-col md:flex-row items-center gap-4 border-none">
          <div className="relative w-full md:w-auto flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search by name, ID or description..."
              className="w-full bg-white/5 border border-transparent focus:border-primary/50 focus:bg-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 p-1 bg-white/5 rounded-2xl border border-white/5 w-full md:w-auto">
            <FilterTab active={filterType === 'all'} label="All" onClick={() => setFilterType('all')} />
            <FilterTab active={filterType === 'debit'} label="Sent" onClick={() => setFilterType('debit')} />
            <FilterTab active={filterType === 'credit'} label="Received" onClick={() => setFilterType('credit')} />
          </div>
        </Card>

        {/* Transactions List */}
        <div className="space-y-4">
          {fetching ? (
            <div className="h-64 flex items-center justify-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredTransactions.length > 0 ? (
            <AnimatePresence mode="popLayout">
              {filteredTransactions.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} />
              ))}
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card/30 border border-dashed border-white/5 rounded-3xl p-24 text-center"
            >
              <div className="inline-flex w-16 h-16 bg-white/5 items-center justify-center rounded-3xl mb-4">
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold">No Records Found</h3>
              <p className="text-muted-foreground mt-2 max-w-xs mx-auto">We couldn&apos;t find any transactions matching your current filters or search terms.</p>
              <button
                onClick={() => { setSearchQuery(''); setFilterType('all'); }}
                className="mt-6 text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterTab({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
        active ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:text-white"
      )}
    >
      {label}
    </button>
  );
}

function TransactionRow({ tx }: { tx: Transaction }) {
  const isDebit = tx.type === 'debit';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-3xl bg-card hover:bg-white/[0.04] border border-white/[0.02] hover:border-white/10 transition-all cursor-pointer"
    >
      <div className="flex items-center gap-6">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
          isDebit ? "bg-destructive/10 text-destructive shadow-destructive/10" : "bg-emerald-500/10 text-emerald-500 shadow-emerald-500/10"
        )}>
          {isDebit ? <ArrowDownLeft className="w-8 h-8 rotate-180" /> : <ArrowDownLeft className="w-8 h-8" />}
        </div>
        <div>
          <h3 className="font-black text-lg tracking-tight">{tx.description}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
              <Calendar className="w-3.5 h-3.5 text-primary/60" />
              {formatDate(tx.date)}
            </div>
            <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/10" />
            <div className="text-xs font-medium text-muted-foreground/80 break-all">
              ID: <span className="font-mono text-primary/60">{tx.recipientUpiId || tx.senderUpiId}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex md:flex-col items-center md:items-end justify-between mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/5">
        <p className={cn(
          "text-2xl font-black tracking-tighter",
          isDebit ? "text-white" : "text-emerald-500"
        )}>
          {isDebit ? '-' : '+'} {formatCurrency(tx.amount)}
        </p>
        <div className={cn(
          "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-black tracking-tighter mt-1",
          tx.status === 'Success' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
        )}>
          {tx.status === 'Success' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
          {tx.status}
        </div>
      </div>
    </motion.div>
  );
}
