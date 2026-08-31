'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Star, ArrowUpRight, Check, Tag as TagIcon, Flame, Award, Sparkles, Zap, Heart } from 'lucide-react';
import { Product, Category, Tag } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  category?: Category;
  tags?: Tag[];
  onTrackClick?: (productId: string) => void;
}

export default function ProductCard({ product, category, tags = [], onTrackClick }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAffiliateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Record click asynchronously
    if (onTrackClick) {
      onTrackClick(product.id);
    } else {
      fetch(`/api/click/${product.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referrer: window.location.href }),
      }).catch(console.error);
    }
  };

  const getBadgeStyle = (badge?: string) => {
    switch (badge) {
      case 'Best Seller':
        return 'bg-amber-500 text-slate-950 font-black border-amber-400 shadow-amber-500/20';
      case 'Trending':
        return 'bg-rose-500 text-white font-extrabold border-rose-400 shadow-rose-500/20';
      case "Editor's Pick":
        return 'bg-indigo-600 text-white font-extrabold border-indigo-400 shadow-indigo-600/20';
      case 'New':
        return 'bg-emerald-500 text-white font-extrabold border-emerald-400 shadow-emerald-500/20';
      case 'Hot Deal':
        return 'bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black border-orange-400 shadow-orange-500/20';
      default:
        return null;
    }
  };

  const badgeClass = getBadgeStyle(product.badge);
  const matchedTags = tags.filter((t) => product.tag_ids?.includes(t.id));
  const fallbackImg = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80';

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden"
    >
      {/* Top Image Box */}
      <div className="relative w-full pt-[75%] bg-slate-100/80 overflow-hidden">
        <Link href={`/product/${product.slug}`} className="absolute inset-0 flex items-center justify-center p-4">
          <img
            src={imgError ? fallbackImg : product.image_url}
            alt={product.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && product.badge !== 'None' && badgeClass && (
            <span className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border shadow-sm ${badgeClass}`}>
              {product.badge === 'Best Seller' && <Award className="w-3 h-3" />}
              {product.badge === 'Trending' && <Flame className="w-3 h-3" />}
              {product.badge === "Editor's Pick" && <Sparkles className="w-3 h-3" />}
              {product.badge === 'Hot Deal' && <Zap className="w-3 h-3" />}
              {product.badge}
            </span>
          )}

          {product.discount && product.discount > 0 && (
            <span className="inline-flex items-center text-[11px] font-black tracking-tight px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200 w-fit">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Category Pill on image */}
        {category && (
          <Link
            href={`/category/${category.slug}`}
            className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-md bg-white/90 backdrop-blur-xs text-slate-700 hover:text-indigo-600 border border-slate-200/80 shadow-2xs hover:bg-white transition-colors"
          >
            {category.name}
          </Link>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
        <div>
          {/* Title */}
          <Link href={`/product/${product.slug}`} className="block group-hover:text-indigo-600 transition-colors">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 line-clamp-2 leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* Short Description */}
          {product.short_description && (
            <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {product.short_description}
            </p>
          )}

          {/* Ratings & Click Count */}
          <div className="mt-2.5 flex items-center gap-2 text-xs">
            <div className="flex items-center text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
              <span className="ml-1 text-slate-900 font-semibold">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 text-[11px]">({product.rating_count.toLocaleString()} reviews)</span>
          </div>

          {/* Hashtags / Tags */}
          {matchedTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {matchedTags.slice(0, 3).map((tag) => (
                <Link
                  key={tag.id}
                  href={`/tag/${tag.slug}`}
                  className="text-[11px] font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 hover:text-indigo-900 px-2 py-0.5 rounded-md transition-colors"
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Price & CTA Action */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                {product.currency}{product.price.toLocaleString()}
              </span>
              {product.old_price && product.old_price > product.price && (
                <span className="text-xs text-slate-400 line-through">
                  {product.currency}{product.old_price.toLocaleString()}
                </span>
              )}
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Amazon Price
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/product/${product.slug}`}
              className="inline-flex items-center justify-center text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 py-2.5 px-3 rounded-xl transition-colors text-center"
            >
              Details →
            </Link>

            <a
              id={`buy-btn-${product.id}`}
              href={product.affiliate_url}
              target="_blank"
              rel="sponsored nofollow noopener"
              onClick={handleAffiliateClick}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-extrabold bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 py-2.5 px-3 rounded-xl shadow-sm hover:shadow-md transition-all text-center group/btn"
            >
              <span>{product.cta_text || 'Buy on Amazon'}</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
