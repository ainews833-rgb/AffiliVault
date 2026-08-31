'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Plus, ExternalLink, Shield, Bell, User } from 'lucide-react';

interface AdminHeaderProps {
  onToggleSidebar: () => void;
  title?: string;
}

export default function AdminHeader({ onToggleSidebar, title }: AdminHeaderProps) {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0 text-white">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          aria-label="Toggle Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
          {title || 'CMS Dashboard'}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/admin/products/new"
          id="admin-header-add-product-btn"
          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Product</span>
        </Link>

        <Link
          href="/"
          target="_blank"
          className="hidden md:inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-2 rounded-xl border border-slate-700 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          <span>View Site</span>
        </Link>

        {/* User Pill */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-xs shadow-inner">
            A
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-200 leading-tight">Admin User</span>
            <span className="text-[10px] text-emerald-400 font-semibold">Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
