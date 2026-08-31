'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  Flame,
  Award,
  Sparkles,
  ShieldCheck,
  Menu,
  X,
  Laptop,
  Headphones,
  Home,
  Gamepad2,
  Activity,
  Briefcase,
  Shirt,
  ExternalLink,
  ChevronRight,
  Zap,
  Info,
  Lock
} from 'lucide-react';
import { Category, SiteSettings } from '@/lib/types';

interface HeaderProps {
  categories?: Category[];
  settings?: SiteSettings;
}

const iconMap: Record<string, React.ReactNode> = {
  Laptop: <Laptop className="w-4 h-4" />,
  Headphones: <Headphones className="w-4 h-4" />,
  Home: <Home className="w-4 h-4" />,
  Gamepad2: <Gamepad2 className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Shirt: <Shirt className="w-4 h-4" />,
};

function HeaderInner({ categories = [], settings }: HeaderProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleSearchQueryChange = (val: string) => {
    setSearchQuery(val);
    if (!val || val.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced autocomplete suggestions
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery.trim())}&limit=5`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setSuggestions(json.data);
          setShowSuggestions(true);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (!searchQuery.trim()) {
      if (selectedCategory && selectedCategory !== 'all') {
        router.push(`/category/${selectedCategory}`);
      } else {
        router.push('/products');
      }
      return;
    }

    let url = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    if (selectedCategory && selectedCategory !== 'all') {
      url += `&category=${encodeURIComponent(selectedCategory)}`;
    }
    router.push(url);
  };

  const siteName = settings?.site_name || 'AffiliVault';
  const announcement = settings?.announcement_text || '🔥 Prime Deal Days: Up to 40% OFF on Top Tech & Smart Home Devices!';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-sm">
      {/* Announcement Bar */}
      {showAnnouncement && settings?.show_announcement !== false && (
        <div id="announcement-bar" className="bg-slate-900 text-slate-100 px-4 py-2 text-xs font-medium flex items-center justify-between transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center w-full">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold uppercase tracking-wider text-[11px] bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
              <Flame className="w-3.5 h-3.5 animate-pulse" /> Verified Deals
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="truncate">{announcement}</span>
            <Link
              href={settings?.announcement_link || '/products'}
              className="hidden md:inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-semibold underline underline-offset-2 ml-1"
            >
              Explore Now <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <button
            id="close-announcement-btn"
            onClick={() => setShowAnnouncement(false)}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors shrink-0"
            aria-label="Close banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" id="site-logo-link" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white flex items-center justify-center font-black text-xl shadow-md group-hover:scale-105 transition-transform border border-slate-800">
            <span className="text-amber-400">A</span>
            <span className="text-white">V</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 leading-none flex items-center gap-1.5">
              {siteName}
              <span className="text-[10px] uppercase font-bold tracking-widest bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded border border-amber-300">
                Deals
              </span>
            </span>
            <span className="text-[11px] text-slate-500 font-medium hidden sm:inline leading-tight">
              Curated Amazon Finds
            </span>
          </div>
        </Link>

        {/* Global Search Bar with Autocomplete */}
        <div ref={searchContainerRef} className="flex-1 max-w-2xl relative hidden md:block">
          <form onSubmit={handleSearchSubmit} className="flex items-center rounded-xl border-2 border-slate-300 focus-within:border-indigo-600 bg-slate-50/70 shadow-inner transition-colors overflow-hidden">
            {/* Category Dropdown */}
            <div className="relative border-r border-slate-300 bg-slate-100/90 text-slate-700 text-xs font-semibold px-3 py-2.5 flex items-center">
              <select
                id="header-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent pr-4 focus:outline-none cursor-pointer appearance-none text-slate-700"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-1.5 text-slate-400">▾</div>
            </div>

            {/* Input field */}
            <input
              id="header-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchQueryChange(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              placeholder="Search best deals, electronics, headphones, gadgets..."
              className="w-full px-3.5 py-2.5 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />

            {/* Clear Button */}
            {searchQuery && (
              <button
                type="button"
                id="header-search-clear-btn"
                onClick={() => {
                  setSearchQuery('');
                  setSuggestions([]);
                }}
                className="p-2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Search Submit Button */}
            <button
              type="submit"
              id="header-search-submit-btn"
              className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-4 py-2.5 flex items-center gap-1.5 transition-colors shrink-0"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-extrabold hidden lg:inline">Search</span>
            </button>
          </form>

          {/* Autocomplete Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div id="search-suggestions-panel" className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50">
              <div className="p-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <span>Suggested Products</span>
                <span>{suggestions.length} matches</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    onClick={() => setShowSuggestions(false)}
                    className="flex items-center gap-3 p-2.5 hover:bg-slate-50 transition-colors group"
                  >
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-12 h-12 object-cover rounded-lg border border-slate-200 shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-800 truncate group-hover:text-indigo-600">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-slate-900">
                          {item.currency}{item.price.toLocaleString()}
                        </span>
                        {item.old_price && (
                          <span className="text-[10px] text-slate-400 line-through">
                            {item.currency}{item.old_price.toLocaleString()}
                          </span>
                        )}
                        {item.badge && item.badge !== 'None' && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 shrink-0" />
                  </Link>
                ))}
              </div>
              <div className="p-2 bg-slate-50 text-center border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700"
                >
                  View all results for &quot;{searchQuery}&quot; →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Action Icons & Admin CMS Access */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/products?trending=true"
            id="nav-trending-link"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Flame className="w-3.5 h-3.5 text-rose-500" />
            Trending
          </Link>

          <Link
            href="/products?featured=true"
            id="nav-featured-link"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-indigo-600 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-amber-500" />
            Top Picks
          </Link>

          {/* Admin CMS Access Button */}
          <Link
            href="/admin"
            id="admin-panel-direct-btn"
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-sm border border-slate-800 hover:border-slate-700 group"
          >
            <Lock className="w-3.5 h-3.5 text-indigo-400 group-hover:rotate-6 transition-transform" />
            <span>Admin CMS</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar (Visible on mobile screens) */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center rounded-xl border border-slate-300 bg-slate-50 overflow-hidden shadow-inner">
          <input
            id="mobile-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchQueryChange(e.target.value)}
            placeholder="Search Amazon affiliate products..."
            className="w-full px-3.5 py-2 text-sm bg-transparent text-slate-900 focus:outline-none"
          />
          <button
            type="submit"
            id="mobile-search-submit-btn"
            className="bg-amber-400 text-slate-900 p-2.5 shrink-0"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Category Pills Strip */}
      <div className="bg-slate-50 border-t border-slate-200/70 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-slate-600">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-100 hover:border-slate-300 transition-all shadow-2xs"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white hover:text-slate-900 hover:border-slate-200 border border-transparent transition-all"
            >
              {iconMap[cat.icon] || <Laptop className="w-3.5 h-3.5" />}
              {cat.name}
            </Link>
          ))}
          <Link
            href="/affiliate-disclosure"
            className="ml-auto hidden lg:inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Amazon Affiliate Disclosure
          </Link>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-drawer-menu" className="md:hidden fixed inset-x-0 top-[110px] bottom-0 bg-slate-950/60 backdrop-blur-xs z-50">
          <div className="bg-white w-full max-h-[85vh] overflow-y-auto p-5 border-b border-slate-200 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-bold text-sm text-slate-900 uppercase tracking-wider">Quick Navigation</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 text-slate-900 font-bold text-xs hover:bg-slate-100"
              >
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" /> All Products
              </Link>
              <Link
                href="/products?trending=true"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-rose-50 text-rose-900 font-bold text-xs hover:bg-rose-100"
              >
                <Flame className="w-4 h-4 text-rose-600" /> Trending Deals
              </Link>
              <Link
                href="/products?featured=true"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 text-amber-900 font-bold text-xs hover:bg-amber-100"
              >
                <Award className="w-4 h-4 text-amber-600" /> Editor&apos;s Picks
              </Link>
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
              >
                <Lock className="w-4 h-4 text-indigo-400" /> Admin CMS
              </Link>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Browse Categories
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-between p-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <div className="flex items-center gap-2">
                      {iconMap[cat.icon] || <Laptop className="w-4 h-4" />}
                      <span>{cat.name}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 text-xs text-slate-500">
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-slate-900">About AffiliVault</Link>
              <Link href="/affiliate-disclosure" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-slate-900">Affiliate Disclosure</Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-slate-900">Contact Us</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default function Header(props: HeaderProps) {
  return (
    <Suspense fallback={<div className="h-20 bg-white border-b border-slate-200 animate-pulse w-full" />}>
      <HeaderInner {...props} />
    </Suspense>
  );
}
