'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Save,
  Trash2,
  ExternalLink,
  Plus,
  X,
  Image as ImageIcon,
  Check,
  Globe,
  Sparkles,
  Award,
  Flame,
  Zap,
  Info,
  DollarSign,
  Star,
  Search,
  Eye
} from 'lucide-react';
import { Product, Category, Tag } from '@/lib/types';
import MediaPickerModal from './MediaPickerModal';
import { useToast } from '@/components/ui/ToastContext';

interface ProductFormProps {
  initialData?: Product;
  categories: Category[];
  tags: Tag[];
  onRefreshCategories?: () => void;
  onRefreshTags?: () => void;
}

export default function ProductForm({
  initialData,
  categories = [],
  tags = [],
  onRefreshCategories,
  onRefreshTags,
}: ProductFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const isEdit = Boolean(initialData?.id);

  // Form State
  const [title, setTitle] = useState(initialData?.title || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [affiliateUrl, setAffiliateUrl] = useState(initialData?.affiliate_url || '');
  const [ctaText, setCtaText] = useState(initialData?.cta_text || 'Buy on Amazon');
  const [price, setPrice] = useState<number | ''>(initialData?.price ?? 0);
  const [oldPrice, setOldPrice] = useState<number | ''>(initialData?.old_price ?? '');
  const [discount, setDiscount] = useState<number | ''>(initialData?.discount ?? 0);
  const [currency, setCurrency] = useState(initialData?.currency || '₹');
  const [rating, setRating] = useState<number>(initialData?.rating ?? 4.5);
  const [ratingCount, setRatingCount] = useState<number>(initialData?.rating_count ?? 150);
  const [shortDesc, setShortDesc] = useState(initialData?.short_description || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [features, setFeatures] = useState<string[]>(initialData?.features || ['']);
  const [imageUrl, setImageUrl] = useState(initialData?.image_url || '');
  const [gallery, setGallery] = useState<string[]>(initialData?.gallery || []);
  const [categoryId, setCategoryId] = useState(initialData?.category_id || (categories[0]?.id || ''));
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initialData?.tag_ids || []);
  const [badge, setBadge] = useState<string>(initialData?.badge || 'None');
  const [status, setStatus] = useState<'published' | 'draft'>(initialData?.status || 'published');
  const [isFeatured, setIsFeatured] = useState<boolean>(initialData?.is_featured || false);
  const [isTrending, setIsTrending] = useState<boolean>(initialData?.is_trending || false);

  // SEO Fields
  const [seoTitle, setSeoTitle] = useState(initialData?.seo_title || '');
  const [seoDescription, setSeoDescription] = useState(initialData?.seo_description || '');
  const [seoKeywords, setSeoKeywords] = useState(initialData?.seo_keywords || '');

  // Modals & UI helpers
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<'main' | 'gallery'>('main');
  const [submitting, setSubmitting] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newTagName, setNewTagName] = useState('');
  const [showQuickCat, setShowQuickCat] = useState(false);
  const [showQuickTag, setShowQuickTag] = useState(false);

  // Auto slug generation if creating new
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setSlug(generatedSlug);
    }
  };

  const handlePriceChange = (val: number | '') => {
    setPrice(val);
    if (typeof val === 'number' && typeof oldPrice === 'number' && oldPrice > val) {
      setDiscount(Math.round(((oldPrice - val) / oldPrice) * 100));
    }
  };

  const handleOldPriceChange = (val: number | '') => {
    setOldPrice(val);
    if (typeof price === 'number' && typeof val === 'number' && val > price) {
      setDiscount(Math.round(((val - price) / val) * 100));
    }
  };

  // Features list helpers
  const handleAddFeature = () => {
    setFeatures([...features, '']);
  };

  const handleUpdateFeature = (index: number, val: string) => {
    const updated = [...features];
    updated[index] = val;
    setFeatures(updated);
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Tag toggle helper
  const toggleTag = (tagId: string) => {
    if (selectedTagIds.includes(tagId)) {
      setSelectedTagIds(selectedTagIds.filter((id) => id !== tagId));
    } else {
      setSelectedTagIds([...selectedTagIds, tagId]);
    }
  };

  // Media Picker handler
  const handleSelectMedia = (url: string) => {
    if (mediaTarget === 'main') {
      setImageUrl(url);
    } else {
      setGallery([...gallery, url]);
    }
  };

  // Quick Add Category
  const handleQuickAddCategory = async () => {
    if (!newCatName.trim()) return;
    try {
      const slugVal = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCatName.trim(), slug: slugVal }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Category added', 'success');
        setCategoryId(data.data.id);
        setNewCatName('');
        setShowQuickCat(false);
        if (onRefreshCategories) onRefreshCategories();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Quick Add Tag
  const handleQuickAddTag = async () => {
    if (!newTagName.trim()) return;
    try {
      const slugVal = newTagName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const res = await fetch('/api/tags', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newTagName.trim(), slug: slugVal }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Tag added', 'success');
        setSelectedTagIds([...selectedTagIds, data.data.id]);
        setNewTagName('');
        setShowQuickTag(false);
        if (onRefreshTags) onRefreshTags();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Form Submit handler
  const handleSubmit = async (e: React.FormEvent, overrideStatus?: 'published' | 'draft') => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Product title is required', 'error');
      return;
    }
    if (!affiliateUrl.trim()) {
      showToast('Amazon affiliate link is required', 'error');
      return;
    }
    if (!imageUrl.trim()) {
      showToast('Featured product image is required', 'error');
      return;
    }

    setSubmitting(true);
    const finalStatus = overrideStatus || status;

    const payload = {
      title: title.trim(),
      slug: slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      short_description: shortDesc.trim(),
      description: description.trim(),
      affiliate_url: affiliateUrl.trim(),
      cta_text: ctaText.trim() || 'Buy on Amazon',
      price: Number(price) || 0,
      old_price: oldPrice ? Number(oldPrice) : null,
      discount: discount ? Number(discount) : 0,
      currency,
      rating: Number(rating) || 4.5,
      rating_count: Number(ratingCount) || 1,
      image_url: imageUrl.trim(),
      gallery: gallery.filter(Boolean),
      category_id: categoryId,
      tag_ids: selectedTagIds,
      features: features.map((f) => f.trim()).filter(Boolean),
      badge: badge as any,
      status: finalStatus,
      is_featured: isFeatured,
      is_trending: isTrending,
      seo_title: seoTitle.trim(),
      seo_description: seoDescription.trim(),
      seo_keywords: seoKeywords.trim(),
    };

    try {
      const url = isEdit && initialData ? `/api/products/${initialData.id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        showToast(
          isEdit ? 'Product updated successfully' : 'Product published successfully',
          'success'
        );
        router.push('/admin/products');
        router.refresh();
      } else {
        showToast(data.error || 'Failed to save product', 'error');
      }
    } catch (err: any) {
      showToast(err.message || 'Error saving product', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={(e) => handleSubmit(e)} className="flex flex-col gap-6">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            {isEdit ? 'Edit Affiliate Product' : 'Add New Affiliate Product'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure Amazon affiliate links, pricing, specs, tags, and media.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isEdit && initialData?.slug && (
            <a
              href={`/product/${initialData.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors border border-slate-700"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </a>
          )}

          <button
            type="button"
            disabled={submitting}
            onClick={(e) => handleSubmit(e, 'draft')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors border border-slate-700"
          >
            Save Draft
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black shadow-md shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{submitting ? 'Saving...' : isEdit ? 'Update Product' : 'Publish Product'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column WordPress Style Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Primary Column: Details & Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Title & Slug Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 block mb-1.5">
                Product Title <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Sony WH-1000XM5 Wireless Noise Cancelling Headphones"
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 text-white text-base font-bold rounded-xl px-4 py-3 focus:outline-none"
              />
            </div>

            {/* Permalink / Slug Box */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
              <span className="text-slate-400 font-semibold shrink-0">Permalink:</span>
              <span className="text-slate-500 truncate font-mono">/product/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="bg-transparent border-b border-dashed border-slate-700 text-indigo-400 font-mono focus:outline-none focus:border-indigo-500 flex-1 px-1 py-0.5"
                placeholder="product-slug-url"
              />
            </div>

            {/* Amazon Affiliate URL */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 block mb-1.5">
                Amazon Affiliate URL <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  required
                  value={affiliateUrl}
                  onChange={(e) => setAffiliateUrl(e.target.value)}
                  placeholder="https://www.amazon.in/dp/B09XS7JWHH?tag=yourtag-21"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 text-amber-400 font-mono text-xs rounded-xl px-4 py-2.5 focus:outline-none"
                />
                <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                  <span>Must include your Amazon Associate tag or direct Amazon link</span>
                  {affiliateUrl.includes('amazon') && (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Valid Amazon Link
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* CTA Button Text */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="Buy on Amazon"
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Currency Symbol
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
                >
                  <option value="₹">₹ (INR)</option>
                  <option value="$">$ (USD)</option>
                  <option value="€">€ (EUR)</option>
                  <option value="£">£ (GBP)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Ratings Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-200">
              Pricing &amp; Amazon Ratings
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Sale Price ({currency})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={price}
                  onChange={(e) => handlePriceChange(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="29990"
                  className="w-full bg-slate-950 border border-slate-800 text-white text-sm font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  List / Old Price
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={oldPrice}
                  onChange={(e) => handleOldPriceChange(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="34990"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-400 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Discount % (Calculated)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="14"
                  className="w-full bg-slate-950 border border-slate-800 text-emerald-400 font-bold text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Star Rating (1-5)
                </label>
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.1"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 text-amber-400 font-bold text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Total Review Count
              </label>
              <input
                type="number"
                min="0"
                value={ratingCount}
                onChange={(e) => setRatingCount(Number(e.target.value))}
                placeholder="1250"
                className="w-full sm:w-1/2 bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Descriptions & Review Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 block mb-1.5">
                Short Description (Summary Card)
              </label>
              <textarea
                rows={2}
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                placeholder="Brief 1-2 sentence hook highlighting primary selling point..."
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
              />
            </div>

            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 block mb-1.5">
                Full In-Depth Review &amp; Analysis
              </label>
              <textarea
                rows={6}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed breakdown covering design, real-world performance, battery life, pros and cons..."
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500 resize-y leading-relaxed"
              />
            </div>
          </div>

          {/* Key Features Bullet List Repeater */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-200">
                Key Features &amp; Specifications
              </h3>
              <button
                type="button"
                onClick={handleAddFeature}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-950/60 border border-indigo-800/40 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Feature</span>
              </button>
            </div>

            <div className="space-y-2">
              {features.map((feat, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-5 text-center text-xs font-bold text-slate-500">
                    {index + 1}.
                  </span>
                  <input
                    type="text"
                    value={feat}
                    onChange={(e) => handleUpdateFeature(index, e.target.value)}
                    placeholder="e.g. Industry-leading Active Noise Cancellation with Auto NC Optimizer"
                    className="flex-1 bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
                  />
                  {features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(index)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SEO Meta Box with Live Google Snippet */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-slate-200">
              <Globe className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-black uppercase tracking-wider">
                Search Engine Optimization (SEO)
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder={title || 'Product Title | AffiliVault'}
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder={shortDesc || 'Discover the best verified Amazon affiliate deals on...'}
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl p-3 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Keywords (comma separated)
                </label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  placeholder="headphones, noise cancelling, amazon deals, audio"
                  className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Live SERP Snippet Preview */}
              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Google Search Snippet Preview
                </span>
                <div className="font-sans">
                  <span className="text-[11px] text-slate-400 block truncate">
                    https://affilivault.com/product/{slug || 'example-product'}
                  </span>
                  <h4 className="text-sm font-medium text-blue-400 hover:underline cursor-pointer truncate">
                    {seoTitle || title || 'Product Title on AffiliVault'}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                    {seoDescription || shortDesc || 'Read our in-depth review, customer ratings, pricing comparison and verified Amazon affiliate links.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Column: Publishing, Media, Taxonomy */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Status & Badges Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 pb-2 border-b border-slate-800">
              Publishing Options
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
              >
                <option value="published">Published (Visible on site)</option>
                <option value="draft">Draft (Admin only)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Curated Badge</label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-500"
              >
                <option value="None">None</option>
                <option value="Best Seller">Best Seller</option>
                <option value="Trending">Trending</option>
                <option value="Editor's Pick">Editor&apos;s Pick</option>
                <option value="Hot Deal">Hot Deal</option>
                <option value="New">New</option>
              </select>
            </div>

            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
                <span>Feature on Homepage Spotlight</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isTrending}
                  onChange={(e) => setIsTrending(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500 w-4 h-4"
                />
                <span>Mark as Trending Deal</span>
              </label>
            </div>
          </div>

          {/* Featured Image Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 pb-2 border-b border-slate-800">
              Featured Image <span className="text-rose-400">*</span>
            </h3>

            {imageUrl ? (
              <div className="flex flex-col gap-2">
                <div className="aspect-square w-full rounded-xl bg-slate-950 border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
                  <img src={imageUrl} alt="Featured Preview" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMediaTarget('main');
                      setIsMediaPickerOpen(true);
                    }}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl transition-colors"
                  >
                    Change Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageUrl('')}
                    className="p-2 text-rose-400 hover:bg-rose-950/40 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMediaTarget('main');
                  setIsMediaPickerOpen(true);
                }}
                className="border-2 border-dashed border-slate-800 hover:border-slate-700 rounded-xl p-6 text-center flex flex-col items-center justify-center gap-2 group transition-colors"
              >
                <ImageIcon className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                <span className="text-xs font-bold text-indigo-400">Set Featured Image</span>
                <span className="text-[10px] text-slate-500">Pick from Media Library or Upload</span>
              </button>
            )}
          </div>

          {/* Gallery Images Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
                Product Gallery
              </h3>
              <button
                type="button"
                onClick={() => {
                  setMediaTarget('gallery');
                  setIsMediaPickerOpen(true);
                }}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
              >
                + Add Image
              </button>
            </div>

            {gallery.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {gallery.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl bg-slate-950 border border-slate-800 p-1 flex items-center justify-center group overflow-hidden">
                    <img src={img} alt="" className="max-h-full max-w-full object-contain" />
                    <button
                      type="button"
                      onClick={() => setGallery(gallery.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 bg-slate-900/90 text-rose-400 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500 text-center py-3">
                No additional gallery images added.
              </p>
            )}
          </div>

          {/* Category Selector Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
                Category
              </h3>
              <button
                type="button"
                onClick={() => setShowQuickCat(!showQuickCat)}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
              >
                + Add New
              </button>
            </div>

            {showQuickCat && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="New category name"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-white text-xs rounded-lg px-2.5 py-1.5 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleQuickAddCategory}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold py-1.5 rounded-lg"
                >
                  Save Category
                </button>
              </div>
            )}

            <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
              {categories.map((cat) => (
                <label
                  key={cat.id}
                  className="flex items-center gap-2 text-xs font-medium text-slate-300 p-1.5 hover:bg-slate-800/50 rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={categoryId === cat.id}
                    onChange={() => setCategoryId(cat.id)}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Tags / Hashtags Multi-select Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
                Tags &amp; Hashtags
              </h3>
              <button
                type="button"
                onClick={() => setShowQuickTag(!showQuickTag)}
                className="text-xs font-bold text-indigo-400 hover:text-indigo-300"
              >
                + Add Tag
              </button>
            </div>

            {showQuickTag && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="e.g. noise-cancelling"
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-white text-xs rounded-lg px-2.5 py-1.5 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleQuickAddTag}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold py-1.5 rounded-lg"
                >
                  Save Tag
                </button>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {tags.map((t) => {
                const isSelected = selectedTagIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTag(t.id)}
                    className={`text-[11px] px-2.5 py-1 rounded-md font-semibold transition-colors ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-bold'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    #{t.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={handleSelectMedia}
      />
    </form>
  );
}
