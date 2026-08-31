'use client';

import React from 'react';
import Link from 'next/link';
import { Laptop, Headphones, Home, Gamepad2, Activity, Briefcase, Sparkles, Shirt, ChevronRight, Folder } from 'lucide-react';
import { Category, Product } from '@/lib/types';

interface PopularCategoriesProps {
  categories: Category[];
  products?: Product[];
}

const iconMap: Record<string, React.ReactNode> = {
  Laptop: <Laptop className="w-5 h-5 text-indigo-600" />,
  Headphones: <Headphones className="w-5 h-5 text-blue-600" />,
  Home: <Home className="w-5 h-5 text-emerald-600" />,
  Gamepad2: <Gamepad2 className="w-5 h-5 text-purple-600" />,
  Activity: <Activity className="w-5 h-5 text-orange-600" />,
  Briefcase: <Briefcase className="w-5 h-5 text-slate-700" />,
  Sparkles: <Sparkles className="w-5 h-5 text-rose-600" />,
  Shirt: <Shirt className="w-5 h-5 text-amber-600" />,
};

export default function PopularCategories({ categories = [], products = [] }: PopularCategoriesProps) {
  // Compute counts
  const countMap = new Map<string, number>();
  products.forEach((p) => {
    countMap.set(p.category_id, (countMap.get(p.category_id) || 0) + 1);
  });

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Popular Categories
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Browse top product departments and verified collections
          </p>
        </div>

        <Link
          href="/products"
          className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group"
        >
          <span>All Departments</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
        {categories.map((cat) => {
          const count = countMap.get(cat.id) || 0;
          return (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-300 hover:scale-[1.02] transition-all text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100/90 group-hover:bg-indigo-50 flex items-center justify-center mb-2 transition-colors">
                {iconMap[cat.icon] || <Folder className="w-5 h-5 text-indigo-600" />}
              </div>
              <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {cat.name}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold mt-0.5">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
