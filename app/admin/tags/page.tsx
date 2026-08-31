'use client';

import React, { useState, useEffect } from 'react';
import { Tags as TagIcon, Plus, Trash2, Edit, ExternalLink } from 'lucide-react';
import { Tag, Product } from '@/lib/types';
import DeleteConfirmModal from '@/components/admin/DeleteConfirmModal';
import { useToast } from '@/components/ui/ToastContext';
import Link from 'next/link';

export default function AdminTagsPage() {
  const { showToast } = useToast();
  const [tags, setTags] = useState<Tag[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Delete State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<Tag | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isSubscribed = true;
    async function load() {
      try {
        const [tagRes, prodRes] = await Promise.all([
          fetch('/api/tags'),
          fetch('/api/products?limit=100'),
        ]);
        const tagData = await tagRes.json();
        const prodData = await prodRes.json();
        if (isSubscribed) {
          if (tagData.success) setTags(tagData.data || []);
          if (prodData.success) setProducts(prodData.data || []);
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

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingId) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '')
      );
    }
  };

  const handleEditClick = (t: Tag) => {
    setEditingId(t.id);
    setName(t.name);
    setSlug(t.slug);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName('');
    setSlug('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };

    try {
      const url = editingId ? `/api/tags/${editingId}` : '/api/tags';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        showToast(editingId ? 'Tag updated' : 'Tag created', 'success');
        handleCancelEdit();
        setRefreshKey((k) => k + 1);
      } else {
        showToast(data.error || 'Failed to save tag', 'error');
      }
    } catch (e: any) {
      showToast(e.message || 'Error saving tag', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!tagToDelete) return;
    try {
      const res = await fetch(`/api/tags/${tagToDelete.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        showToast('Tag deleted', 'success');
        setDeleteModalOpen(false);
        setTagToDelete(null);
        setRefreshKey((k) => k + 1);
      }
    } catch (e) {
      showToast('Error deleting tag', 'error');
    }
  };

  // Compute count of products per tag
  const countMap = new Map<string, number>();
  products.forEach((p) => {
    p.tag_ids?.forEach((tid) => {
      countMap.set(tid, (countMap.get(tid) || 0) + 1);
    });
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Tags &amp; Hashtags
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Manage product hashtags (e.g. #amazonfinds, #noisecancelling, #wireless) for discovery.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Form */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              {editingId ? 'Edit Tag' : 'Add New Tag'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Tag / Hashtag Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. noise-cancelling"
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="noise-cancelling"
                className="w-full bg-slate-950 border border-slate-800 text-indigo-400 font-mono text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/30 disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>{submitting ? 'Saving...' : editingId ? 'Update Tag' : 'Add Tag'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Table */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Existing Tags ({tags.length})
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-400 font-extrabold uppercase tracking-wider text-[10px]">
                  <th className="p-3.5">Tag</th>
                  <th className="p-3.5">Slug</th>
                  <th className="p-3.5">Products</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {tags.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 font-bold text-slate-200">
                      <span className="text-indigo-400 font-normal">#</span>{t.name}
                    </td>

                    <td className="p-3.5 font-mono text-slate-400 text-[11px]">
                      /{t.slug}
                    </td>

                    <td className="p-3.5 font-bold text-slate-300">
                      {countMap.get(t.id) || 0} items
                    </td>

                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/tag/${t.slug}`}
                          target="_blank"
                          className="p-1.5 text-slate-400 hover:text-white rounded-lg"
                          title="View on site"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          onClick={() => handleEditClick(t)}
                          className="p-1.5 text-slate-400 hover:text-indigo-400 rounded-lg"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            setTagToDelete(t);
                            setDeleteModalOpen(true);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setTagToDelete(null);
        }}
        onConfirm={handleDelete}
        title="Delete Tag"
        message={`Are you sure you want to delete #${tagToDelete?.name}?`}
      />
    </div>
  );
}
