'use client';

import React, { useState } from 'react';
import {
  Database,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  FileJson,
  ShieldAlert
} from 'lucide-react';
import { useToast } from '@/components/ui/ToastContext';

export default function AdminBackupPage() {
  const { showToast } = useToast();
  const [restoring, setRestoring] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleExportBackup = async () => {
    try {
      const res = await fetch('/api/backup');
      const data = await res.json();
      if (data.success) {
        const jsonStr = JSON.stringify(data.data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `affilivault-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast('Backup downloaded successfully', 'success');
      } else {
        showToast('Export failed', 'error');
      }
    } catch (e) {
      showToast('Export error', 'error');
    }
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm('Restoring will overwrite current database contents. Do you want to proceed?')) {
      return;
    }

    setRestoring(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        const res = await fetch('/api/backup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data: parsed }),
        });
        const result = await res.json();
        if (result.success) {
          showToast('Database successfully restored from backup', 'success');
        } else {
          showToast(result.error || 'Restore failed', 'error');
        }
      } catch (err: any) {
        showToast(err.message || 'Invalid JSON backup file', 'error');
      } finally {
        setRestoring(false);
      }
    };
    reader.readAsText(file);
  };

  const handleResetToDemo = async () => {
    if (!confirm('This will wipe all custom products and restore standard default demo data. Are you sure?')) {
      return;
    }

    setResetting(true);
    try {
      const res = await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Database reset to demo catalogue', 'success');
      } else {
        showToast(data.error || 'Reset failed', 'error');
      }
    } catch (e) {
      showToast('Reset failed', 'error');
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Backup &amp; Restore Database
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Safeguard your affiliate products, categories, media, and search analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-950/60 text-indigo-400 border border-indigo-800/40 flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Export Full Database</h2>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Download a complete, formatted JSON dump of all products, categories, tags, settings, clicks, and media records.
              </p>
            </div>
          </div>

          <button
            onClick={handleExportBackup}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/30"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON Backup</span>
          </button>
        </div>

        {/* Import Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 flex items-center justify-center">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Restore from Backup</h2>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Upload a previously exported JSON backup file to overwrite and restore complete database records.
              </p>
            </div>
          </div>

          <label className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 border border-slate-700 cursor-pointer transition-colors">
            <FileJson className="w-4 h-4 text-emerald-400" />
            <span>{restoring ? 'Restoring...' : 'Select JSON File to Restore'}</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleImportBackup}
              disabled={restoring}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Danger Zone: Reset to Demo */}
      <div className="bg-rose-950/20 border border-rose-800/40 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-950 text-rose-400 flex items-center justify-center shrink-0 border border-rose-800/60">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">Reset Database to Initial Demo Content</h2>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
              Deletes any custom changes and re-seeds default top-rated electronics, audio, and gadgets.
            </p>
          </div>
        </div>

        <button
          onClick={handleResetToDemo}
          disabled={resetting}
          className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shrink-0 disabled:opacity-50"
        >
          {resetting ? 'Resetting...' : 'Reset to Default Demo Data'}
        </button>
      </div>
    </div>
  );
}
