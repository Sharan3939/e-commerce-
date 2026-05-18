import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { authService } from '../services/authService';
import { setUser } from '../redux/authSlice';
import { Pencil, ShieldCheck, CreditCard, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function UserProfile() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await authService.updateProfile(formData);
      dispatch(setUser(response.data.user));
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-10 text-slate-100">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_0.5fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel border-white/10 bg-slate-900/90 p-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Member area</p>
                  <h1 className="mt-2 text-3xl font-bold text-white">Hello, {user?.name || 'Valued Member'}</h1>
                </div>
                <div className="rounded-full bg-slate-900/80 px-5 py-4 text-sm text-slate-200 shadow-lg">
                  <p className="text-slate-400">Role</p>
                  <p className="mt-2 text-lg font-semibold text-white">{user?.role || 'customer'}</p>
                </div>
              </div>
              <p className="max-w-2xl text-slate-400">Manage your profile, update contact details, and review your membership benefits in one sleek dashboard.</p>
            </div>

            <form onSubmit={handleSave} className="mt-10 space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-xl">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  <span className="text-slate-400">Full Name</span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  <span className="text-slate-400">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  <span className="text-slate-400">Phone</span>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </label>
                <label className="block text-sm text-slate-300 md:col-span-2">
                  <span className="text-slate-400">Address</span>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={4}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                  />
                </label>
              </div>
              <button type="submit" disabled={saving} className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600">
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel border-white/10 bg-slate-900/90 p-8">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-brand-500/10 p-4 text-cyan-200">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Account security</p>
                  <p className="mt-2 text-lg font-semibold text-white">Two-step verification enabled</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400">Your account is protected with secure login and encrypted payment options.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel border-white/10 bg-slate-900/90 p-8">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-cyan-500/10 p-4 text-cyan-100">
                  <CreditCard className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Payment methods</p>
                  <p className="mt-2 text-lg font-semibold text-white">2 cards linked</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400">Keep your payment methods ready for one-click checkout.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel border-white/10 bg-slate-900/90 p-8">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-brand-500/10 p-4 text-brand-200">
                  <Package className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Recent activity</p>
                  <p className="mt-2 text-lg font-semibold text-white">3 active orders</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400">Check your latest purchases and delivery status at a glance.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
