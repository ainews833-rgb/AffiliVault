'use client';

import React, { useState, useEffect, use } from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import ProductGrid from '@/components/public/ProductGrid';
import { Product, Category, Tag, SiteSettings } from '@/lib/types';
import Link from 'next/link';
import { Search, ChevronRight, Home, SlidersHorizontal } from 'lucide-react';

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedParams = use(searchParams);
  const query = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';
  const categorySlug = typeof resolvedParams.category === 'string' ? resolvedParams.category : '';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    async function fetchSearch() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (query) queryParams.set('q', query);
        if (categorySlug) queryParams.set('category', categorySlug);
        queryParams.set('sort', sortBy);

        const [prodRes, setRes] = await Promise.all([
          fetch(`/api/products?${queryParams.toString()}`),
          fetch('/api/settings'),
        ]);

        const prodData = await prodRes.json();
        const setData = await setRes.json();

        if (prodData.success) {
          setProducts(prodData.data || []);
          if (prodData.categories) setCategories(prodData.categories);
          if (prodData.tags) setTags(prodData.tags);
          if (prodData.pagination) setTotal(prodData.pagination.total || 0);
        }

        if (setData.success) {
          setSettings(setData.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchSearch();
  }, [query, categorySlug, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col gap-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-slate-900 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900">Search Results</span>
          {query && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-indigo-600 font-bold">&quot;{query}&quot;</span>
            </>
          )}
        </div>

        {/* Search Results Summary Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {query ? (
                  <>
                    Search results for: <span className="text-indigo-600 font-black">&quot;{query}&quot;</span>
                  </>
                ) : (
                  'All Affiliate Products'
                )}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Found {total} {total === 1 ? 'product' : 'products'} matching your search criteria
              </p>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 bg-slate-100 rounded-2xl" />
              ))}
            </div>
          ) : (
            <ProductGrid
              products={products}
              categories={categories}
              tags={tags}
              total={total}
              onSortChange={(s) => setSortBy(s)}
              currentSort={sortBy}
            />
          )}
        </section>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
