import React from 'react';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import HeroBanner from '@/components/public/HeroBanner';
import PopularCategories from '@/components/public/PopularCategories';
import ProductGrid from '@/components/public/ProductGrid';
import { getProducts, getCategories, getTags, getSettings } from '@/lib/db';
import Link from 'next/link';
import { Flame, Award, ArrowRight, ShieldCheck, Sparkles, Zap, Star } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { products } = getProducts({ status: 'published', limit: 40 });
  const categories = getCategories();
  const tags = getTags();
  const settings = getSettings();

  const featuredProducts = products.filter((p) => p.is_featured);
  const trendingProducts = products.filter((p) => p.is_trending);
  const spotlightProduct = featuredProducts[0] || products[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-10">
        {/* Top Hero Banner */}
        <HeroBanner featuredProduct={spotlightProduct} />

        {/* Popular Categories */}
        <PopularCategories categories={categories} products={products} />

        {/* Trending Deals Section */}
        {trendingProducts.length > 0 && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                  <Flame className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                    Trending Deals &amp; Discounts
                    <span className="text-xs bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full">
                      Hot
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Highest price drops and community favorites right now
                  </p>
                </div>
              </div>

              <Link
                href="/products?trending=true"
                className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 group"
              >
                <span>View All Trending</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <ProductGrid
              products={trendingProducts.slice(0, 4)}
              categories={categories}
              tags={tags}
            />
          </section>
        )}

        {/* Editor's Choice / Featured Collection */}
        {featuredProducts.length > 0 && (
          <section className="bg-gradient-to-br from-indigo-50/50 via-white to-blue-50/40 rounded-3xl p-6 sm:p-8 border border-indigo-100/90 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Editor&apos;s Top Picks &amp; Best Sellers
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Hand-tested gear with highest verified buyer ratings
                  </p>
                </div>
              </div>

              <Link
                href="/products?featured=true"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group"
              >
                <span>View All Picks</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <ProductGrid
              products={featuredProducts.slice(0, 4)}
              categories={categories}
              tags={tags}
            />
          </section>
        )}

        {/* Full Discovery Catalog Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
          <ProductGrid
            title="Latest Product Discoveries"
            subtitle="Browse recently reviewed gadgets, smart appliances and home essentials"
            products={products}
            categories={categories}
            tags={tags}
            total={products.length}
          />
        </section>

        {/* Trust & Transparency Feature Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Zero Cost To You</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                When you purchase through our Amazon affiliate links, we may earn a small referral commission with zero price markup for you.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Expert Curated Only</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                No sponsored hype. Every gadget is evaluated on durability, real-world utility, user sentiment, and warranty backing.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900">Daily Deal Updates</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Our CMS system refreshes prices and deal availability daily so you never miss a lightning discount or coupon code.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
