'use client';

import React, { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Copy,
  Check,
  Search,
  ExternalLink,
  Plus,
  RefreshCw
} from 'lucide-react';
import { MediaItem } from '@/lib/types';
import DeleteConfirmModal from '@/components/admin/DeleteConfirmModal';
import { useToast } from '@/components/ui/ToastContext';

export default function AdminMediaPage() {
  const { showToast } = useToast();
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [showAddUrl, setShowAddUrl] = useState(false);

  // Delete State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [mediaToDelete, setMediaToDelete] = useState<MediaItem | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isSubscribed = true;
    async function load() {
      try {
        const res = await fetch('/api/media');
        const data = await res.json();
        if (isSubscribed && data.success) {
          setMediaList(data.data || []);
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const res = await fetch('/api/media', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            url: base64,
            mime_type: file.type,
            size_bytes: file.size,
          }),
        });
        const data = await res.json();
        if (data.success) {
          showToast('Image uploaded successfully', 'success');
          setRefreshKey((k) => k + 1);
        } else {
          showToast(data.error || 'Upload failed', 'error');
        }
      } catch (err: any) {
        showToast(err.message || 'Upload error', 'error');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddCustomUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: 'External Image Asset',
          url: customUrl.trim(),
          mime_type: 'image/jpeg',
          size_bytes: 0,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Image URL saved to media library', 'success');
        setCustomUrl('');
        setShowAddUrl(false);
        setRefreshKey((k) => k + 1);
      }
    } catch (e) {
      showToast('Failed to save image URL', 'error');
    }
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    showToast('Image URL copied to clipboard!', 'success');
  };

  const handleDelete = async () => {
    if (!mediaToDelete) return;
    try {
      const res = await fetch(`/api/media?id=${mediaToDelete.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        showToast('Media item deleted', 'success');
        setDeleteModalOpen(false);
        setMediaToDelete(null);
        setRefreshKey((k) => k + 1);
      }
    } catch (e) {
      showToast('Error deleting media', 'error');
    }
  };

  const filteredMedia = mediaList.filter((m) =>
    (m.filename || m.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Media Library
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Upload product photos, banners, and external image assets.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddUrl(!showAddUrl)}
            className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add by URL</span>
          </button>

          <label className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-indigo-600/30 cursor-pointer transition-all">
            <Upload className="w-4 h-4" />
            <span>Upload Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Add by URL popup */}
      {showAddUrl && (
        <form
          onSubmit={handleAddCustomUrl}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center gap-3"
        >
          <input
            type="url"
            required
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
            className="flex-1 bg-slate-950 border border-slate-800 text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500 w-full"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shrink-0"
          >
            Save to Library
          </button>
        </form>
      )}

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search media filenames..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <span className="text-xs font-bold text-slate-400">
          {filteredMedia.length} assets
        </span>
      </div>

      {/* Media Grid */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-slate-500">
            <div className="inline-block w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-2" />
            <p className="text-xs font-semibold">Loading media assets...</p>
          </div>
        ) : filteredMedia.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredMedia.map((item) => (
              <div
                key={item.id}
                className="group relative bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex flex-col justify-between overflow-hidden hover:border-slate-700 transition-all shadow-sm"
              >
                <div className="aspect-square w-full rounded-xl bg-slate-900 flex items-center justify-center p-2 overflow-hidden mb-2">
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-slate-300 truncate" title={item.filename}>
                    {item.filename}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {new Date(item.created_at).toLocaleDateString()}
                  </p>
                </div>

                {/* Hover overlay actions */}
                <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => handleCopyUrl(item.url)}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-white"
                    title="Copy URL"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>

                  <button
                    onClick={() => {
                      setMediaToDelete(item);
                      setDeleteModalOpen(true);
                    }}
                    className="p-1 text-slate-500 hover:text-rose-400 rounded transition-colors"
                    title="Delete Image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 text-xs">
            No media files found. Upload images to populate your library.
          </div>
        )}
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setMediaToDelete(null);
        }}
        onConfirm={handleDelete}
        title="Delete Media File"
        message={`Are you sure you want to delete "${mediaToDelete?.filename}"? Any products referencing this image may show a broken link.`}
      />
    </div>
  );
}
