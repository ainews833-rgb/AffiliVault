'use client';

import React, { useState, useEffect, use } from 'react';
import ProductForm from '@/components/admin/ProductForm';
import { Product, Category, Tag } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface EditProps {
  params: Promise<{ id: string }>;
}

export default function AdminEditProductPage({ params }: EditProps) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isSubscribed = true;
    async function load() {
      try {
        const [prodRes, catRes, tagRes] = await Promise.all([
          fetch(`/api/products/${productId}`),
          fetch('/api/categories'),
          fetch('/api/tags'),
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();
        const tagData = await tagRes.json();

        if (isSubscribed) {
          if (prodData.success) {
            setProduct(prodData.data);
          } else {
            router.push('/admin/products');
            return;
          }

          if (catData.success) setCategories(catData.data || []);
          if (tagData.success) setTags(tagData.data || []);
        }
      } catch (e) {
        console.error(e);
        if (isSubscribed) {
          router.push('/admin/products');
        }
      } finally {
        if (isSubscribed) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      isSubscribed = false;
    };
  }, [productId, router, refreshKey]);

  if (loading || !product) {
    return (
      <div className="p-8 text-center text-slate-500">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs font-semibold">Loading product data...</p>
      </div>
    );
  }

  return (
    <ProductForm
      initialData={product}
      categories={categories}
      tags={tags}
      onRefreshCategories={() => setRefreshKey((k) => k + 1)}
      onRefreshTags={() => setRefreshKey((k) => k + 1)}
    />
  );
}
