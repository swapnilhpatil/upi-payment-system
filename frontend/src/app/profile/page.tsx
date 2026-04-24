"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { User, ShieldCheck, Smartphone, Mail, Hash, CheckCircle2, AlertTriangle, type LucideIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '@/services/api';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';

const mpinSchema = z.object({
  mpin: z.string().length(4, "MPIN must be 4 digits").regex(/^\d+$/, "MPIN must be numeric"),
  confirmMpin: z.string()
}).refine((data) => data.mpin === data.confirmMpin, {
  message: "MPINs don't match",
  path: ["confirmMpin"],
});

type MpinFormValues = z.infer<typeof mpinSchema>;

export default function ProfilePage() {
  const { user, refreshProfile, loading } = useAuth();
  const router = useRouter();
  const [mpinLoading, setMpinLoading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MpinFormValues>({
    resolver: zodResolver(mpinSchema),
  });

  const onSetMpin = async (data: MpinFormValues) => {
    setMpinLoading(true);
    try {
      await api.post('/auth/set-mpin', { mPin: data.mpin });
      await refreshProfile();
      toast.success("MPIN set successfully!");
      reset();
    } catch (err: unknown) {
      const error = err as AxiosError<{message: string}>;
      toast.error(error.response?.data?.message || "Failed to set MPIN");
    } finally {
      setMpinLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-6 md:px-12">
      <Navbar />

      <div className="max-w-4xl mx-auto space-y-10">
        <section>
          <h1 className="text-4xl font-black tracking-tighter">Your Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your identity and security settings.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Details */}
          <Card className="glass-dark border-white/5 md:col-span-2">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-primary/20 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>UPI User since 2025</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 px-10 pb-10">
              <ProfileItem icon={Smartphone} label="Mobile Number" value={`+91 ${user.phone}`} />
              <ProfileItem icon={Mail} label="Email Address" value={user.email} />
              <ProfileItem icon={Hash} label="UPI ID" value={user.upiId} />
            </CardContent>
          </Card>

          {/* Security Card */}
          <Card className="glass-dark border-white/5 h-fit">
            <CardHeader>
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="w-5 h-5" />
                <span className="font-bold text-sm uppercase tracking-widest">Security Status</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-3xl">
                {user.hasMPinSet ? (
                  <>
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-3" />
                    <p className="font-bold text-center">MPIN Active</p>
                    <p className="text-xs text-muted-foreground text-center mt-1">Your account is secured for transactions.</p>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-12 h-12 text-amber-500 mb-3" />
                    <p className="font-bold text-center">MPIN Required</p>
                    <p className="text-xs text-muted-foreground text-center mt-1">You must set an MPIN to enable payments.</p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* MPIN Action Section */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/20 bg-primary/5 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl">
                {user.hasMPinSet ? "Change your Security PIN" : "Setup your Transaction MPIN"}
              </CardTitle>
              <CardDescription>
                A 4-digit PIN is required to authorize all payments and wallet actions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSetMpin)} className="flex flex-col md:flex-row gap-6 items-end">
                <div className="flex-1 w-full md:w-auto">
                    <Input
                      label="New 4-Digit MPIN"
                      type="password"
                      maxLength={4}
                      placeholder="1234"
                      error={errors.mpin?.message}
                      {...register('mpin')}
                    />
                </div>
                <div className="flex-1 w-full md:w-auto">
                    <Input
                      label="Confirm MPIN"
                      type="password"
                      maxLength={4}
                      placeholder="1234"
                      error={errors.confirmMpin?.message}
                      {...register('confirmMpin')}
                    />
                </div>
                <Button type="submit" loading={mpinLoading} className="w-full md:w-auto px-10">
                  {user.hasMPinSet ? "Update MPIN" : "Set MPIN"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function ProfileItem({ icon: Icon, label, value }: { icon: LucideIcon, label: string, value: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
        <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </div>
  );
}
