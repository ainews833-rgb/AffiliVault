'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, Sparkles, ShieldCheck, Flame, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { Product } from '@/lib/types';

interface HeroBannerProps {
  featuredProduct?: Product;
}

export default function HeroBanner({ featuredProduct }: HeroBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white shadow-xl border border-slate-800">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-10 sm:py-14 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Headline & Value Prop */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-bold w-fit shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Curated Handpicked Product Discovery
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Discover Top-Rated <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400">Amazon Finds</span> &amp; Verified Deals
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
            We track, review, and curate the highest quality tech, smart home devices, gaming setups, and everyday essentials so you always buy the best on Amazon at the lowest prices.
          </p>

          {/* Value Props Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2 text-xs font-semibold text-slate-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Tested Picks</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Official Amazon Links</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Daily Price Drops</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <Link
              href="/products"
              id="hero-explore-catalog-btn"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-sm px-6 py-3.5 rounded-2xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-[1.02] transition-all"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/products?trending=true"
              id="hero-trending-deals-btn"
              className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 font-bold text-sm px-5 py-3.5 rounded-2xl border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <Flame className="w-4 h-4 text-rose-400" />
              <span>Today&apos;s Trending Deals</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Featured Spotlight Card */}
        {featuredProduct && (
          <div className="lg:col-span-5 relative">
            <div className="relative bg-slate-900/90 backdrop-blur-md rounded-2xl p-5 border border-slate-700/80 shadow-2xl overflow-hidden group">
              <div className="absolute top-4 right-4 z-10">
                <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-600 text-white shadow-md">
                  <Flame className="w-3 h-3 animate-pulse" /> Spotlight Deal
                </span>
              </div>

              <div className="w-full h-48 bg-white/95 rounded-xl p-3 flex items-center justify-center overflow-hidden mb-4">
                <img
                  src={featuredProduct.image_url}
                  alt={featuredProduct.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-base text-white line-clamp-2 leading-snug">
                  {featuredProduct.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {featuredProduct.short_description}
                </p>

                <div className="flex items-baseline justify-between pt-2 border-t border-slate-800">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-amber-400">
                      {featuredProduct.currency}{featuredProduct.price.toLocaleString()}
                    </span>
                    {featuredProduct.old_price && (
                      <span className="text-xs text-slate-500 line-through">
                        {featuredProduct.currency}{featuredProduct.old_price.toLocaleString()}
                      </span>
                    )}
                    {featuredProduct.discount && (
                      <span className="text-xs font-bold text-emerald-400">
                        {featuredProduct.discount}% OFF
                      </span>
                    )}
                  </div>

                  <a
                    id="hero-spotlight-buy-btn"
                    href={featuredProduct.affiliate_url}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="inline-flex items-center gap-1 text-xs font-bold bg-amber-400 text-slate-950 px-3.5 py-2 rounded-xl hover:bg-amber-300 transition-colors shadow-sm"
                  >
                    <span>View Deal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
