'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ExternalLink,
  Star,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Award,
  Flame,
  Sparkles,
  Zap,
  Tag as TagIcon,
  ChevronRight,
  Home,
  MessageCircle,
  Twitter
} from 'lucide-react';
import { Product, Category, Tag, SiteSettings } from '@/lib/types';
import { useToast } from '@/components/ui/ToastContext';

interface ProductDetailClientProps {
  product: Product;
  category?: Category;
  tags?: Tag[];
  settings?: SiteSettings;
}

export default function ProductDetailClient({
  product,
  category,
  tags = [],
  settings,
}: ProductDetailClientProps) {
  const { showToast } = useToast();
  const allImages = [product.image_url, ...(product.gallery || [])].filter(Boolean);
  const [selectedImage, setSelectedImage] = useState(allImages[0] || product.image_url);
  const [copied, setCopied] = useState(false);

  const matchedTags = tags.filter((t) => product.tag_ids?.includes(t.id));

  const handleAffiliateClick = () => {
    // Record click in database
    fetch(`/api/click/${product.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ referrer: window.location.href }),
    }).catch(console.error);
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      showToast('Product link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleShareWhatsApp = () => {
    if (typeof window !== 'undefined') {
      const text = encodeURIComponent(`Check out this deal on ${product.title}: ${window.location.href}`);
      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    }
  };

  const handleShareTwitter = () => {
    if (typeof window !== 'undefined') {
      const text = encodeURIComponent(`Found a great Amazon deal: ${product.title}`);
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`, '_blank');
    }
  };

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'Best Seller':
        return 'bg-amber-500 text-slate-950 font-black border-amber-400';
      case 'Trending':
        return 'bg-rose-600 text-white font-extrabold border-rose-400';
      case "Editor's Pick":
        return 'bg-indigo-600 text-white font-extrabold border-indigo-400';
      case 'New':
        return 'bg-emerald-600 text-white font-extrabold border-emerald-400';
      case 'Hot Deal':
        return 'bg-gradient-to-r from-orange-500 to-rose-600 text-white font-black border-orange-400';
      default:
        return null;
    }
  };

  const badgeClass = getBadgeStyle(product.badge);

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb Bar */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-slate-900 flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/products" className="hover:text-slate-900">
          Products
        </Link>
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href={`/category/${category.slug}`} className="hover:text-slate-900">
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-800 font-bold truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main Product Showcase Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Main Large Image Container */}
          <div className="relative w-full aspect-square bg-slate-50 rounded-2xl border border-slate-200/80 p-6 flex items-center justify-center overflow-hidden">
            <img
              src={selectedImage}
              alt={product.title}
              className="max-h-full max-w-full object-contain mix-blend-multiply transition-all duration-300"
            />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {product.badge && product.badge !== 'None' && badgeClass && (
                <span className={`inline-flex items-center gap-1 text-xs uppercase tracking-wider px-3 py-1 rounded-full border shadow-sm ${badgeClass}`}>
                  {product.badge === 'Best Seller' && <Award className="w-3.5 h-3.5" />}
                  {product.badge === 'Trending' && <Flame className="w-3.5 h-3.5" />}
                  {product.badge === "Editor's Pick" && <Sparkles className="w-3.5 h-3.5" />}
                  {product.badge === 'Hot Deal' && <Zap className="w-3.5 h-3.5" />}
                  {product.badge}
                </span>
              )}

              {product.discount && product.discount > 0 && (
                <span className="inline-flex items-center text-xs font-black tracking-tight px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-300 w-fit">
                  Save {product.discount}%
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-18 h-18 rounded-xl bg-slate-50 border-2 p-1.5 flex items-center justify-center transition-all shrink-0 ${
                    selectedImage === img
                      ? 'border-indigo-600 shadow-md ring-2 ring-indigo-600/20'
                      : 'border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                </button>
              ))}
            </div>
          )}

          {/* Social Share Bar */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-700">Share this deal:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                title="Share on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>

              <button
                onClick={handleShareTwitter}
                className="p-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors"
                title="Share on Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Product Overview & Buy Action */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Category Tag */}
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-full mb-3 transition-colors"
              >
                {category.name}
              </Link>
            )}

            {/* Main Title */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              {product.title}
            </h1>

            {/* Ratings & Verification */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center text-amber-500 font-bold bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <Star className="w-4 h-4 fill-current text-amber-400" />
                <span className="ml-1 text-slate-900 font-bold">{product.rating.toFixed(1)}</span>
                <span className="text-slate-500 font-normal ml-1">/ 5.0</span>
              </div>
              <span className="text-slate-500 font-medium">
                ({product.rating_count.toLocaleString()} customer ratings)
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Amazon Listing
              </span>
            </div>

            {/* Price Box */}
            <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-baseline justify-between">
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Amazon Current Price
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    {product.currency}{product.price.toLocaleString()}
                  </span>
                  {product.old_price && product.old_price > product.price && (
                    <span className="text-base text-slate-400 line-through">
                      {product.currency}{product.old_price.toLocaleString()}
                    </span>
                  )}
                  {product.discount && product.discount > 0 && (
                    <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 justify-end">
                  <CheckCircle2 className="w-3.5 h-3.5" /> In Stock on Amazon
                </span>
                <span className="text-[10px] text-slate-400">
                  Prime Fast Delivery Available
                </span>
              </div>
            </div>

            {/* Short Description */}
            {product.short_description && (
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {product.short_description}
              </p>
            )}

            {/* Key Features Bullet Points */}
            {product.features && product.features.length > 0 && (
              <div className="mt-5 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
                  Key Highlights &amp; Specs:
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tag Pills */}
            {matchedTags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {matchedTags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/tag/${tag.slug}`}
                    className="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Primary Action Button */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col gap-3">
            <a
              id="product-detail-buy-button"
              href={product.affiliate_url}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={handleAffiliateClick}
              className="w-full bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center justify-center gap-2 group transition-all text-center"
            >
              <span>{product.cta_text || 'Buy on Amazon'}</span>
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>

            {/* Guarantee / Value props strip */}
            <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-slate-500 pt-2">
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-50 border border-slate-100">
                <Truck className="w-4 h-4 text-indigo-600" />
                <span>Prime Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-50 border border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Amazon A-to-z Guarantee</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-50 border border-slate-100">
                <RotateCcw className="w-4 h-4 text-amber-600" />
                <span>Free 30-Day Returns</span>
              </div>
            </div>

            {/* Small FTC Affiliate notice */}
            <p className="text-[10px] text-slate-400 text-center leading-tight">
              * Prices and availability subject to change on Amazon. As an Amazon Associate, we earn from qualifying purchases.
            </p>
          </div>
        </div>
      </div>

      {/* Full Description & Review Analysis */}
      {product.description && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm flex flex-col gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight pb-3 border-b border-slate-100">
            Product Overview &amp; In-Depth Review
          </h2>
          <div className="text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line">
            {product.description}
          </div>
        </div>
      )}
    </div>
  );
}
