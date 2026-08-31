'use client';

import React, { useState, useEffect } from 'react';
import { X, Upload, Check, Image as ImageIcon, Link as LinkIcon, Search } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { useToast } from '@/components/ui/ToastContext';

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
}

export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  title = 'Select Media Image',
}: MediaPickerModalProps) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'library' | 'upload' | 'url'>('library');
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUrl, setSelectedUrl] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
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
      }
    }
    load();
    return () => {
      isSubscribed = false;
    };
  }, [isOpen, refreshKey]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Convert to base64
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
          setSelectedUrl(data.data.url);
          setActiveTab('library');
        } else {
          showToast(data.error || 'Upload failed', 'error');
        }
      } catch (err: any) {
        showToast(err.message || 'Upload error', 'error');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCustomUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;

    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: 'External Image',
          url: customUrl.trim(),
          mime_type: 'image/jpeg',
          size_bytes: 0,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Image added to library', 'success');
        onSelect(customUrl.trim());
        onClose();
      }
    } catch (err: any) {
      onSelect(customUrl.trim());
      onClose();
    }
  };

  if (!isOpen) return null;

  const filteredMedia = mediaList.filter((m) =>
    (m.filename || m.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <ImageIcon className="w-5 h-5 text-indigo-400" />
            <span>{title}</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950 px-4 gap-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('library')}
            className={`py-3 border-b-2 transition-colors ${
              activeTab === 'library'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Media Library ({mediaList.length})
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`py-3 border-b-2 transition-colors ${
              activeTab === 'upload'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Upload File
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`py-3 border-b-2 transition-colors ${
              activeTab === 'url'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Insert by URL
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'library' && (
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search media files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              {loading ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="aspect-square bg-slate-800 animate-pulse rounded-xl" />
                  ))}
                </div>
              ) : filteredMedia.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {filteredMedia.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedUrl(item.url)}
                      className={`relative aspect-square rounded-xl bg-slate-950 border-2 overflow-hidden cursor-pointer group p-1.5 flex items-center justify-center ${
                        selectedUrl === item.url
                          ? 'border-indigo-500 ring-2 ring-indigo-500/30'
                          : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.filename}
                        className="max-h-full max-w-full object-contain"
                      />
                      {selectedUrl === item.url && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-slate-500 text-xs">
                  No images found. You can upload an image or insert an image URL.
                </div>
              )}
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-950/60 text-indigo-400 flex items-center justify-center">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Select image from your device</p>
                <p className="text-xs text-slate-400 mt-1">PNG, JPG, WEBP or GIF supported</p>
              </div>
              <label className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition-colors mt-2">
                <span>Browse Files</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {activeTab === 'url' && (
            <form onSubmit={handleCustomUrlSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Direct Image URL (e.g. Unsplash, Amazon CDN, Imgur):
                </label>
                <input
                  type="url"
                  required
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              {customUrl && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-3">
                  <img
                    src={customUrl}
                    alt="Preview"
                    className="w-16 h-16 object-contain rounded-lg bg-slate-900 border border-slate-800"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="text-xs text-slate-400 truncate">
                    Previewing URL image
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl self-start transition-colors"
              >
                Use This Image URL
              </button>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>

          {activeTab === 'library' && (
            <button
              disabled={!selectedUrl}
              onClick={() => {
                if (selectedUrl) {
                  onSelect(selectedUrl);
                  onClose();
                }
              }}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold px-5 py-2 rounded-xl transition-colors"
            >
              Select Image
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
