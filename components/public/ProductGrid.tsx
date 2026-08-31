'use client';

import React from 'react';
import ProductCard from './ProductCard';
import { Product, Category, Tag } from '@/lib/types';
import { SlidersHorizontal, ChevronLeft, ChevronRight, PackageOpen } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  categories?: Category[];
  tags?: Tag[];
  title?: string;
  subtitle?: string;
  total?: number;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onSortChange?: (sort: string) => void;
  currentSort?: string;
}

export default function ProductGrid({
  products = [],
  categories = [],
  tags = [],
  title,
  subtitle,
  total,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  onSortChange,
  currentSort = 'newest',
}: ProductGridProps) {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  return (
    <div className="w-full">
      {/* Section Header & Sort Controls */}
      {(title || onSortChange) && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
          <div>
            {title && (
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {subtitle}
              </p>
            )}
            {total !== undefined && (
              <span className="text-xs font-semibold text-slate-400 mt-0.5 block">
                Showing {products.length} of {total} products
              </span>
            )}
          </div>

          {onSortChange && (
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <label htmlFor="product-sort-select" className="text-xs font-bold text-slate-500 whitespace-nowrap">
                Sort by:
              </label>
              <select
                id="product-sort-select"
                value={currentSort}
                onChange={(e) => onSortChange(e.target.value)}
                className="text-xs font-semibold bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-indigo-600 shadow-2xs cursor-pointer"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="popular">Most Popular & Clicks</option>
                <option value="discount">Highest Discount</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* Grid List */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              category={categoryMap.get(product.category_id)}
              tags={tags}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No products found</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            We couldn&apos;t find any products matching your current filters. Try changing your query or resetting filters.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && onPageChange && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            id="prev-page-btn"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="p-2 rounded-xl border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 text-xs font-bold">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`w-9 h-9 rounded-xl font-bold transition-colors ${
                  pageNum === currentPage
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {pageNum}
              </button>
            ))}
          </div>

          <button
            id="next-page-btn"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="p-2 rounded-xl border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
