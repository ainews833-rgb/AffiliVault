'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import StatCard from '@/components/admin/StatCard';
import {
  Package,
  FolderTree,
  Tags,
  MousePointerClick,
  Search,
  Image as ImageIcon,
  Plus,
  ArrowUpRight,
  TrendingUp,
  ExternalLink,
  Flame,
  Award,
  RefreshCw,
  Database,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { Product, SearchLog, ClickLog } from '@/lib/types';
import { useToast } from '@/components/ui/ToastContext';

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isSubscribed = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch('/api/admin/stats');
        const data = await res.json();
        if (isSubscribed && data.success) {
          setStats(data.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (isSubscribed) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      isSubscribed = false;
    };
  }, [refreshKey]);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div>
          <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
            Overview Dashboard
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Affiliate Performance &amp; Content Management
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry on Amazon affiliate links, search intent, and product catalog.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setRefreshKey((k) => k + 1);
              showToast('Dashboard metrics refreshed', 'info');
            }}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Refresh Metrics"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-indigo-600/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </Link>
        </div>
      </div>

      {/* 4-Col Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatCard
          title="Total Products"
          value={stats?.total_products ?? 0}
          subtitle={`${stats?.published_products ?? 0} published, ${stats?.draft_products ?? 0} drafts`}
          icon={<Package className="w-5 h-5" />}
          trend="+12% this month"
          trendUp={true}
        />

        <StatCard
          title="Outbound Clicks"
          value={stats?.total_clicks ?? 0}
          subtitle="Amazon affiliate redirects"
          icon={<MousePointerClick className="w-5 h-5" />}
          trend="+28% conversion"
          trendUp={true}
        />

        <StatCard
          title="Search Queries"
          value={stats?.total_searches ?? 0}
          subtitle="Visitor discovery queries"
          icon={<Search className="w-5 h-5" />}
          trend="Active"
          trendUp={true}
        />

        <StatCard
          title="Taxonomy & Media"
          value={(stats?.total_categories ?? 0) + (stats?.total_tags ?? 0)}
          subtitle={`${stats?.total_categories ?? 0} categories, ${stats?.total_tags ?? 0} tags`}
          icon={<FolderTree className="w-5 h-5" />}
        />
      </div>

      {/* 2-Column Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Top Performing Amazon Deals */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <Flame className="w-4 h-4 text-rose-500" />
                <span>Top Converting Amazon Products</span>
              </div>
              <Link
                href="/admin/products"
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-800/80 mt-2">
              {stats?.top_products && stats.top_products.length > 0 ? (
                stats.top_products.slice(0, 5).map((prod: Product) => (
                  <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={prod.image_url}
                        alt={prod.title}
                        className="w-11 h-11 rounded-lg object-contain bg-slate-950 border border-slate-800 p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        <Link
                          href={`/admin/products/${prod.id}/edit`}
                          className="text-xs font-bold text-slate-200 hover:text-indigo-400 truncate block"
                        >
                          {prod.title}
                        </Link>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-500">
                          <span>{prod.currency}{prod.price.toLocaleString()}</span>
                          <span>•</span>
                          <span className="text-indigo-400 font-semibold">{prod.badge || 'Standard'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-lg flex items-center gap-1">
                        <MousePointerClick className="w-3 h-3" />
                        {prod.click_count || 0} clicks
                      </span>
                      <a
                        href={prod.affiliate_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                        title="Open Amazon URL"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-xs text-slate-500">
                  No product clicks recorded yet.
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 mt-2 border-t border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Calculated from direct visitor click interactions</span>
            <Link href="/admin/analytics" className="text-indigo-400 hover:underline">
              Full Analytics Report →
            </Link>
          </div>
        </div>

        {/* Right 5 cols: Search Queries & System Health */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Recent Search Queries */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <Search className="w-4 h-4 text-indigo-400" />
                <span>Trending Search Queries</span>
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                User Demand
              </span>
            </div>

            <div className="space-y-2">
              {stats?.popular_searches && stats.popular_searches.length > 0 ? (
                stats.popular_searches.slice(0, 5).map((sq: any, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs"
                  >
                    <span className="font-semibold text-slate-300 truncate">
                      &quot;{sq.query}&quot;
                    </span>
                    <span className="text-[11px] font-bold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded-md shrink-0">
                      {sq.count} searches
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-slate-500">
                  No search logs recorded yet.
                </div>
              )}
            </div>
          </div>

          {/* System & Storage Status Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <Database className="w-4 h-4 text-emerald-400" />
                <span>Persistence &amp; Backups</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                <CheckCircle2 className="w-3 h-3" /> Online
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Database is securely persisted in <code className="text-indigo-400 font-mono text-[11px]">/data/affilivault-db.json</code>. You can export complete snapshots anytime.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/admin/backup"
                className="text-center bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl border border-slate-700 transition-colors"
              >
                Export JSON Backup
              </Link>
              <Link
                href="/admin/settings"
                className="text-center bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl border border-slate-700 transition-colors"
              >
                Settings Config
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
