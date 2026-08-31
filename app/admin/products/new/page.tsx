'use client';

import React, { useState, useEffect } from 'react';
import ProductForm from '@/components/admin/ProductForm';
import { Category, Tag } from '@/lib/types';

export default function AdminNewProductPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isSubscribed = true;
    async function load() {
      try {
        const [catRes, tagRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/tags'),
        ]);
        const catData = await catRes.json();
        const tagData = await tagRes.json();
        if (isSubscribed) {
          if (catData.success) setCategories(catData.data || []);
          if (tagData.success) setTags(tagData.data || []);
        }
      } catch (e) {
        console.error(e);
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
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500">
        <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs font-semibold">Loading product editor...</p>
      </div>
    );
  }

  return (
    <ProductForm
      categories={categories}
      tags={tags}
      onRefreshCategories={() => setRefreshKey((k) => k + 1)}
      onRefreshTags={() => setRefreshKey((k) => k + 1)}
    />
  );
}
