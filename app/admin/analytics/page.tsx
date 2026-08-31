'use client';

import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  MousePointerClick,
  Search,
  ExternalLink,
  Flame,
  ArrowUpRight,
  TrendingUp,
  Download,
  Calendar,
  Globe
} from 'lucide-react';
import { Product, ClickLog, SearchLog } from '@/lib/types';
import StatCard from '@/components/admin/StatCard';
import { useToast } from '@/components/ui/ToastContext';

export default function AdminAnalyticsPage() {
  const { showToast } = useToast();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/stats');
        const data = await res.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleExportCSV = () => {
    if (!stats?.recent_clicks || stats.recent_clicks.length === 0) {
      showToast('No click data to export', 'info');
      return;
    }

    const headers = ['Click ID', 'Product ID', 'Referrer', 'User Agent', 'Timestamp'];
    const rows = stats.recent_clicks.map((c: ClickLog) => [
      c.id,
      c.product_id,
      `"${c.referrer || ''}"`,
      `"${(c.user_agent || '').replace(/"/g, '""')}"`,
      c.timestamp || c.created_at || '',
    ]);

    const csvContent = [headers.join(','), ...rows.map((r: any) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `affiliate-clicks-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Click logs exported as CSV', 'success');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Clicks &amp; Search Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Monitor Amazon affiliate conversion traffic, popular intent, and click-through rates.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-indigo-400" />
          <span>Export Clicks CSV</span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Affiliate Clicks"
          value={stats?.total_clicks ?? 0}
          subtitle="Outbound to Amazon"
          icon={<MousePointerClick className="w-5 h-5" />}
          trend="+18% vs last week"
          trendUp={true}
        />
        <StatCard
          title="Search Volume"
          value={stats?.total_searches ?? 0}
          subtitle="Internal product queries"
          icon={<Search className="w-5 h-5" />}
        />
        <StatCard
          title="Conversion Efficiency"
          value={stats?.total_searches ? `${((stats.total_clicks / (stats.total_searches || 1)) * 100).toFixed(1)}%` : '0%'}
          subtitle="Clicks per search interaction"
          icon={<TrendingUp className="w-5 h-5" />}
          trend="Strong"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Top Converting Products */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-rose-500" />
              <span>Top Clicked Amazon Products</span>
            </h2>
            <span className="text-[11px] text-slate-400 font-bold">Ranked by clicks</span>
          </div>

          <div className="divide-y divide-slate-800">
            {stats?.top_products && stats.top_products.length > 0 ? (
              stats.top_products.map((prod: Product, idx: number) => (
                <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-black text-slate-500 w-4 text-center">
                      #{idx + 1}
                    </span>
                    <img
                      src={prod.image_url}
                      alt={prod.title}
                      className="w-10 h-10 rounded-lg object-contain bg-slate-950 border border-slate-800 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-200 truncate">
                        {prod.title}
                      </p>
                      <span className="text-[10px] text-indigo-400 font-semibold">
                        {prod.currency}{prod.price.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-black text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2.5 py-1 rounded-lg shrink-0">
                    {prod.click_count || 0} clicks
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-slate-500">
                No clicks recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Search Intent & Logs */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Search className="w-4 h-4 text-indigo-400" />
              <span>Search Keywords &amp; Query Logs</span>
            </h2>
          </div>

          <div className="space-y-2">
            {stats?.popular_searches && stats.popular_searches.length > 0 ? (
              stats.popular_searches.map((sq: any, i: number) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                >
                  <span className="font-semibold text-slate-300">
                    &quot;{sq.query}&quot;
                  </span>
                  <span className="text-xs font-bold text-indigo-400 bg-indigo-950/60 px-2.5 py-0.5 rounded-lg">
                    {sq.count} searches
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-slate-500">
                No search queries logged yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
