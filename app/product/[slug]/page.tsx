import React from 'react';
import { notFound } from 'next/navigation';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import ProductGrid from '@/components/public/ProductGrid';
import ProductDetailClient from './ProductDetailClient';
import { getProductBySlug, getProducts, getCategories, getTags, getSettings } from '@/lib/db';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: 'Product Not Found | AffiliVault' };
  }

  return {
    title: product.seo_title || `${product.title} - Best Amazon Deals | AffiliVault`,
    description: product.seo_description || product.short_description,
    keywords: product.seo_keywords,
    openGraph: {
      title: product.title,
      description: product.short_description,
      images: [{ url: product.image_url }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categories = getCategories();
  const tags = getTags();
  const settings = getSettings();
  const category = categories.find((c) => c.id === product.category_id);

  // Fetch related products in the same category
  const { products: relatedProducts } = getProducts({
    categorySlug: category?.slug,
    status: 'published',
    limit: 5,
  });

  const filteredRelated = relatedProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100/50 text-slate-900 font-sans">
      <Header categories={categories} settings={settings} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full flex flex-col gap-10">
        <ProductDetailClient
          product={product}
          category={category}
          tags={tags}
          settings={settings}
        />

        {/* Related Products Section */}
        {filteredRelated.length > 0 && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-6">
              You Might Also Like in {category?.name || 'This Category'}
            </h2>
            <ProductGrid
              products={filteredRelated}
              categories={categories}
              tags={tags}
            />
          </section>
        )}
      </main>

      <Footer settings={settings} categories={categories} />
    </div>
  );
}
