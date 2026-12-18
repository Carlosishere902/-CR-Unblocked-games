import React, { useState } from 'react';
import { Check, Copy, Download, Plus, X } from 'lucide-react';

function isSafeIframeSrc(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function parseIframeInput(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (trimmed.toLowerCase().includes('<iframe')) {
    const match = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
    return match ? match[1].trim() : null;
  }
  return trimmed;
}

export function AddGameModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Arcade');
  const [controls, setControls] = useState('Keyboard / Mouse');
  const [description, setDescription] = useState('');
  const [iframeInput, setIframeInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const extractedSrc = parseIframeInput(iframeInput);
    if (!title.trim()) {
      setError('Enter a game title.');
      return;
    }
    if (!extractedSrc || !isSafeIframeSrc(extractedSrc)) {
      setError('Enter a valid http/https URL, relative /games/... path, or <iframe> tag.');
      return;
    }

    const cleanTitle = title.trim();
    const id = `${cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
    const newGame = {
      id,
      title: cleanTitle,
      category,
      description: description.trim() || 'Custom iframe game added to your local catalog.',
      controls: controls.trim() || 'Keyboard / Mouse',
      isCustom: true,
      iframe: {
        src: extractedSrc,
        title: cleanTitle,
        allow: 'fullscreen; autoplay',
        sandbox: 'allow-scripts allow-same-origin',
        embedHtml: `<iframe src="${extractedSrc}" title="${cleanTitle}" allow="fullscreen; autoplay" sandbox="allow-scripts allow-same-origin"></iframe>`,
      },
    };

    onAdd(newGame);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-game-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg bg-[#131C2E] border border-slate-700 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 id="add-game-title" className="text-lg font-bold text-slate-50">
            Add Iframe Game
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-xs font-medium text-rose-200 bg-rose-950/70 border border-rose-800 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="game-title" className="block text-xs font-medium text-slate-300 mb-1.5">
              Game Title
            </label>
            <input
              id="game-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Retro Pinball"
              className="w-full px-3.5 py-2.5 text-sm text-slate-100 bg-[#0B1120] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="game-category" className="block text-xs font-medium text-slate-300 mb-1.5">
                Category
              </label>
              <select
                id="game-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-100 bg-[#0B1120] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-500"
              >
                <option value="Arcade">Arcade</option>
                <option value="Puzzle">Puzzle</option>
                <option value="Action">Action</option>
                <option value="Classic">Classic</option>
              </select>
            </div>
            <div>
              <label htmlFor="game-controls" className="block text-xs font-medium text-slate-300 mb-1.5">
                Controls
              </label>
              <input
                id="game-controls"
                type="text"
                value={controls}
                onChange={(e) => setControls(e.target.value)}
                placeholder="Arrow Keys"
                className="w-full px-3.5 py-2.5 text-sm text-slate-100 bg-[#0B1120] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="game-iframe" className="block text-xs font-medium text-slate-300 mb-1.5">
              Iframe URL or &lt;iframe&gt; HTML Snippet
            </label>
            <textarea
              id="game-iframe"
              rows={3}
              value={iframeInput}
              onChange={(e) => setIframeInput(e.target.value)}
              placeholder='<iframe src="https://example.com/game" title="My Game"></iframe>'
              className="w-full px-3.5 py-2.5 text-xs font-mono text-slate-100 bg-[#0B1120] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label htmlFor="game-desc" className="block text-xs font-medium text-slate-300 mb-1.5">
              Short Description
            </label>
            <input
              id="game-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of how to play"
              className="w-full px-3.5 py-2.5 text-sm text-slate-100 bg-[#0B1120] border border-slate-700 rounded-lg focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-slate-100 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Save to Library
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function JsonCatalogModal({ games, onClose }) {
  const [copied, setCopied] = useState(false);
  const formattedJson = JSON.stringify({ games }, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted frames
    }
  };

  const handleDownload = () => {
    const blob = new Blob([formattedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'games.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="json-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
    >
      <div className="w-full max-w-3xl bg-[#131C2E] border border-slate-700 rounded-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-800">
          <div>
            <h2 id="json-modal-title" className="text-lg font-bold text-slate-50">
              games.json Iframe Catalog
            </h2>
            <p className="text-xs text-slate-400">
              Every game is stored with its iframe source, sandbox, and embed attributes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy JSON'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download games.json
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="p-2 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-auto bg-[#0B1120]">
          <pre className="text-xs font-mono text-slate-300 leading-relaxed whitespace-pre">
            {formattedJson}
          </pre>
        </div>
      </div>
    </div>
  );
}
