'use client';

import React, { useState, useEffect, useMemo, use } from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import ProductGrid from '@/components/public/ProductGrid';
import { Product, Category, Tag, SiteSettings } from '@/lib/types';
import { SlidersHorizontal, Filter, X, RotateCcw, ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

interface ProductsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedParams = use(searchParams);
  const initialCategory = typeof resolvedParams.category === 'string' ? resolvedParams.category : 'all';
  const initialTag = typeof resolvedParams.tag === 'string' ? resolvedParams.tag : '';
  const initialSearch = typeof resolvedParams.q === 'string' ? resolvedParams.q : '';
  const initialBadge = typeof resolvedParams.badge === 'string' ? resolvedParams.badge : 'all';
  const initialTrending = resolvedParams.trending === 'true';
  const initialFeatured = resolvedParams.featured === 'true';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [settings, setSettings] = useState<SiteSettings | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTag, setSelectedTag] = useState(initialTag);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedBadge, setSelectedBadge] = useState(initialBadge);
  const [isTrending, setIsTrending] = useState(initialTrending);
  const [isFeatured, setIsFeatured] = useState(initialFeatured);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Fetch products with active filter parameters
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory && selectedCategory !== 'all') queryParams.set('category', selectedCategory);
        if (selectedTag) queryParams.set('tag', selectedTag);
        if (searchQuery) queryParams.set('q', searchQuery);
        if (selectedBadge && selectedBadge !== 'all') queryParams.set('badge', selectedBadge);
        if (isTrending) queryParams.set('trending', 'true');
        if (isFeatured) queryParams.set('featured', 'true');
        queryParams.set('sort', sortBy);
        queryParams.set('page', currentPage.toString());
        queryParams.set('limit', '20');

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
          if (prodData.pagination) {
            setTotalPages(prodData.pagination.totalPages || 1);
            setTotalCount(prodData.pagination.total || 0);
          }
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

    loadData();
  }, [selectedCategory, selectedTag, searchQuery, selectedBadge, isTrending, isFeatured, sortBy, currentPage]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedTag('');
    setSearchQuery('');
    setSelectedBadge('all');
    setIsTrending(false);
    setIsFeatured(false);
    setSortBy('newest');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    Boolean(selectedTag) ||
    Boolean(searchQuery) ||
    selectedBadge !== 'all' ||
    isTrending ||
    isFeatured;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col gap-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-slate-900 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900">All Products</span>
          {selectedCategory !== 'all' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="capitalize text-indigo-600 font-bold">{selectedCategory.replace('-', ' ')}</span>
            </>
          )}
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="flex items-center gap-2 text-xs font-bold text-slate-800 bg-slate-100 px-3.5 py-2 rounded-xl"
          >
            <Filter className="w-4 h-4 text-indigo-600" />
            <span>Filters {hasActiveFilters && '(Active)'}</span>
          </button>

          <span className="text-xs font-semibold text-slate-500">
            {totalCount} products found
          </span>
        </div>

        {/* Main Content Layout with Left Filters & Right Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Sidebar Filters */}
          <aside className={`lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm flex-col gap-6 ${showMobileFilter ? 'flex' : 'hidden lg:flex'}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                <span>Filter Products</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block mb-2">
                Category
              </label>
              <div className="flex flex-col gap-1 max-h-60 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setCurrentPage(1);
                  }}
                  className={`text-left text-xs font-medium px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                    selectedCategory === 'all'
                      ? 'bg-slate-900 text-white font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>All Categories</span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setCurrentPage(1);
                    }}
                    className={`text-left text-xs font-medium px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedCategory === cat.slug
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Badges Filter */}
            <div className="pt-2 border-t border-slate-100">
              <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block mb-2">
                Curated Badges
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {['all', 'Best Seller', 'Trending', "Editor's Pick", 'Hot Deal', 'New'].map((badge) => (
                  <button
                    key={badge}
                    type="button"
                    onClick={() => {
                      setSelectedBadge(badge);
                      setCurrentPage(1);
                    }}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border text-center font-bold transition-all ${
                      selectedBadge === badge
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {badge === 'all' ? 'All Badges' : badge}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Feature Toggles */}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">
                Highlights
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isTrending}
                  onChange={(e) => {
                    setIsTrending(e.target.checked);
                    setCurrentPage(1);
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <span>🔥 Trending Only</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => {
                    setIsFeatured(e.target.checked);
                    setCurrentPage(1);
                  }}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                />
                <span>⭐ Editor&apos;s Picks Only</span>
              </label>
            </div>

            {/* Hashtags / Tag Chips */}
            {tags.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <label className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block mb-2">
                  Popular Tags
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setSelectedTag(selectedTag === t.slug ? '' : t.slug);
                        setCurrentPage(1);
                      }}
                      className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-all ${
                        selectedTag === t.slug
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      #{t.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>

          {/* Right Product Grid Area */}
          <section className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-80 bg-slate-100 rounded-2xl" />
                ))}
              </div>
            ) : (
              <ProductGrid
                title={
                  selectedCategory !== 'all'
                    ? `${selectedCategory.replace('-', ' ').toUpperCase()} Products`
                    : 'Affiliate Catalog'
                }
                subtitle="All products feature direct, verified Amazon affiliate links"
                products={products}
                categories={categories}
                tags={tags}
                total={totalCount}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(p) => setCurrentPage(p)}
                onSortChange={(s) => setSortBy(s)}
                currentSort={sortBy}
              />
            )}
          </section>
        </div>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
