'use client';

import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  accentColor?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendUp = true,
}: StatCardProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-all hover:border-slate-700">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-indigo-400">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {value}
          </span>
          {subtitle && (
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        {trend && (
          <div
            className={`inline-flex items-center text-xs font-bold px-2 py-0.5 rounded-md ${
              trendUp
                ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-800/40'
                : 'text-rose-400 bg-rose-950/40 border border-rose-800/40'
            }`}
          >
            {trendUp ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
            {trend}
          </div>
        )}
      </div>
    </div>
  );
}
