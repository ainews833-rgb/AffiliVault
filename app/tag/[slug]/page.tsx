import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import ProductGrid from '@/components/public/ProductGrid';
import { getTagBySlug, getProducts, getCategories, getTags, getSettings } from '@/lib/db';
import Link from 'next/link';
import { ChevronRight, Home, Tag as TagIcon } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tag = getTagBySlug(slug);
  if (!tag) return { title: 'Tag Not Found | AffiliVault' };

  return {
    title: `#${tag.name} Amazon Deals & Products | AffiliVault`,
    description: `Browse all hand-picked Amazon products and deals tagged with #${tag.name}.`,
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tag = getTagBySlug(slug);

  if (!tag) {
    notFound();
  }

  const { products, total } = getProducts({
    tagSlug: tag.slug,
    status: 'published',
    limit: 50,
  });

  const categories = getCategories();
  const tags = getTags();
  const settings = getSettings();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col gap-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/" className="hover:text-slate-900 flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/products" className="hover:text-slate-900">
            Tags
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold">#{tag.name}</span>
        </div>

        {/* Tag Header Hero */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
              <TagIcon className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                #{tag.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Showing all curated Amazon affiliate products tagged with <span className="font-semibold text-indigo-600">#{tag.name}</span>.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 text-center shrink-0">
            <span className="text-xl font-black text-slate-900 block leading-tight">{total}</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Matching Items</span>
          </div>
        </div>

        {/* Products Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
          <ProductGrid
            products={products}
            categories={categories}
            tags={tags}
            total={total}
            title={`Products with #${tag.name}`}
            subtitle="Click on any item to view product specifications and buy on Amazon"
          />
        </section>
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
