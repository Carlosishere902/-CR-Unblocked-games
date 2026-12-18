import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, Heart, Maximize2, Minimize2, RotateCw } from 'lucide-react';

export function GamePlayer({ game, isFavorite, onToggleFavorite, onClose }) {
  const stageRef = useRef(null);
  const iframeRef = useRef(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      iframeRef.current?.focus();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [game.id, reloadKey]);

  const handleToggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in nested iframes; ignore cleanly
    }
  };

  return (
    <section
      aria-label={`Playing ${game.title}`}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8"
    >
      <div
        ref={stageRef}
        className="bg-[#131C2E] border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800 bg-[#0F172A]">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Library
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-50 truncate">
                {game.title}
              </h1>
              <p className="text-xs text-slate-400 truncate">
                {game.category}
                <span aria-hidden="true" className="mx-1.5">·</span>
                {game.controls}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(game.id)}
              aria-pressed={isFavorite}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFavorite
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
              {isFavorite ? 'Favorited' : 'Favorite'}
            </button>

            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              Reload
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  Exit Fullscreen
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  Fullscreen
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={`relative w-full bg-[#070B14] ${
            isFullscreen ? 'flex-1 min-h-0' : 'h-[62vh] min-h-[460px] max-h-[720px]'
          }`}
          onClick={() => iframeRef.current?.focus()}
        >
          <iframe
            key={`${game.id}-${reloadKey}`}
            ref={iframeRef}
            src={game.iframe.src}
            title={game.iframe.title || game.title}
            allow={game.iframe.allow || 'fullscreen; autoplay'}
            sandbox={game.iframe.sandbox || 'allow-scripts allow-same-origin'}
            className="w-full h-full border-0 block"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-slate-800 bg-[#0F172A] text-xs text-slate-400">
          <span>
            Click inside the game frame if keyboard controls do not respond immediately.
          </span>
          <a
            href={game.iframe.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Open iframe source
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
