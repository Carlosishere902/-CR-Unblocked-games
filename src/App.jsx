import React, { useEffect, useMemo, useState } from 'react';
import { Heart, Play, Plus, Search, Trash2 } from 'lucide-react';
import { GameCoverArtwork } from './components/GameCoverArtwork.jsx';
import { AddGameModal, JsonCatalogModal } from './components/GameModals.jsx';
import { GamePlayer } from './components/GamePlayer.jsx';

const CATEGORIES = ['All', 'Puzzle', 'Arcade', 'Action', 'Classic'];
const FAVORITES_KEY = 'arcadevault_favorites_v1';
const RECENT_KEY = 'arcadevault_recent_v1';
const CUSTOM_GAMES_KEY = 'arcadevault_custom_games_v1';

const HERO_BANNER_SRC = '/src/assets/images/arcade_hero_banner_1797554259270.jpg';

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [baseGames, setBaseGames] = useState([]);
  const [customGames, setCustomGames] = useState(() => readStorageArray(CUSTOM_GAMES_KEY));
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [navSection, setNavSection] = useState('all');
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeGameId, setActiveGameId] = useState(null);
  const [favorites, setFavorites] = useState(() => readStorageArray(FAVORITES_KEY));
  const [recentIds, setRecentIds] = useState(() => readStorageArray(RECENT_KEY));

  const [showAddModal, setShowAddModal] = useState(false);
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  const loadCatalog = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/games.json');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setBaseGames(Array.isArray(data.games) ? data.games : []);
    } catch {
      setLoadError('Unable to load /games.json. Please verify the JSON catalog is available.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentIds]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_GAMES_KEY, JSON.stringify(customGames));
    } catch {
      // Ignore storage quota errors
    }
  }, [customGames]);

  const allGames = useMemo(() => [...baseGames, ...customGames], [baseGames, customGames]);

  const activeGame = useMemo(
    () => allGames.find((g) => g.id === activeGameId) ?? null,
    [allGames, activeGameId]
  );

  const featuredGame = useMemo(
    () => allGames.find((g) => g.featured) ?? allGames[0] ?? null,
    [allGames]
  );

  const filteredGames = useMemo(() => {
    let list = allGames;

    if (navSection === 'favorites') {
      list = list.filter((g) => favorites.includes(g.id));
    } else if (navSection === 'recent') {
      list = recentIds
        .map((id) => list.find((g) => g.id === id))
        .filter(Boolean);
    }

    if (category !== 'All') {
      list = list.filter((g) => g.category === category);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.controls.toLowerCase().includes(q)
      );
    }

    return list;
  }, [allGames, navSection, category, searchQuery, favorites, recentIds]);

  const handleLaunchGame = (game) => {
    setActiveGameId(game.id);
    setRecentIds((prev) => [game.id, ...prev.filter((id) => id !== game.id)].slice(0, 12));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomGame = (game) => {
    setCustomGames((prev) => [game, ...prev]);
    setNavSection('all');
    setCategory('All');
    setSearchQuery('');
  };

  const handleDeleteCustomGame = (id) => {
    setCustomGames((prev) => prev.filter((g) => g.id !== id));
    if (activeGameId === id) {
      setActiveGameId(null);
    }
  };

  const scrollToLibrary = () => {
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      <header className="border-b border-slate-800/90 bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveGameId(null);
              setNavSection('all');
            }}
            className="text-xl font-extrabold tracking-tight text-slate-50 whitespace-nowrap shrink-0"
          >
            ArcadeVault
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => {
                setActiveGameId(null);
                setNavSection('all');
              }}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                navSection === 'all' && !activeGame
                  ? 'text-amber-400 border-amber-400'
                  : 'text-slate-300 border-transparent hover:text-slate-50'
              }`}
            >
              All Games
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveGameId(null);
                setNavSection('recent');
              }}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                navSection === 'recent' && !activeGame
                  ? 'text-amber-400 border-amber-400'
                  : 'text-slate-300 border-transparent hover:text-slate-50'
              }`}
            >
              Recently Played
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveGameId(null);
                setNavSection('favorites');
              }}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                navSection === 'favorites' && !activeGame
                  ? 'text-amber-400 border-amber-400'
                  : 'text-slate-300 border-transparent hover:text-slate-50'
              }`}
            >
              Favorites
            </button>
            <button
              type="button"
              onClick={() => setShowJsonModal(true)}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-slate-300 hover:text-slate-50 transition-colors cursor-pointer"
            >
              JSON Catalog
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Game
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeGame ? (
          <GamePlayer
            game={activeGame}
            isFavorite={favorites.includes(activeGame.id)}
            onToggleFavorite={handleToggleFavorite}
            onClose={() => setActiveGameId(null)}
          />
        ) : (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
                <p className="text-xs font-semibold tracking-wider uppercase text-amber-400 mb-3">
                  Unblocked HTML5 Arcade
                </p>
                <h1
                  className="font-extrabold tracking-tight text-slate-50 leading-[1.08] mb-4 max-w-xl"
                  style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)', textWrap: 'balance' }}
                >
                  Instant browser games, powered by a JSON iframe catalog.
                </h1>
                <p className="text-base text-slate-300 leading-relaxed max-w-lg mb-7">
                  Play classic puzzle, action, and arcade games directly in your browser with zero
                  downloads or external trackers. Every title is stored cleanly as an iframe entry
                  in a single JSON file.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {featuredGame && (
                    <button
                      type="button"
                      onClick={() => handleLaunchGame(featuredGame)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-slate-950" />
                      Play {featuredGame.title}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={scrollToLibrary}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-200 bg-[#131C2E] hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-800 bg-[#131C2E]">
                  {!heroImgError ? (
                    <img
                      src={HERO_BANNER_SRC}
                      alt="Retro-modern gaming desk setup"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#131C2E] to-slate-800" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                  {featuredGame && (
                    <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-amber-400 mb-1">
                          Featured Iframe Title
                        </p>
                        <p className="text-lg font-bold text-slate-50">{featuredGame.title}</p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {featuredGame.category}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          {featuredGame.controls}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleLaunchGame(featuredGame)}
                        className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Launch
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        <div className="md:hidden max-w-7xl mx-auto px-4 pb-4 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setNavSection('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
              navSection === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-[#131C2E] text-slate-300'
            }`}
          >
            All Games
          </button>
          <button
            type="button"
            onClick={() => setNavSection('recent')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
              navSection === 'recent' ? 'bg-amber-500 text-slate-950' : 'bg-[#131C2E] text-slate-300'
            }`}
          >
            Recently Played
          </button>
          <button
            type="button"
            onClick={() => setNavSection('favorites')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${
              navSection === 'favorites'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-[#131C2E] text-slate-300'
            }`}
          >
            Favorites
          </button>
          <button
            type="button"
            onClick={() => setShowJsonModal(true)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#131C2E] text-slate-300 whitespace-nowrap shrink-0"
          >
            JSON Catalog
          </button>
        </div>

        <section id="library" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="border-t border-slate-800/80 pt-8 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-50">
                {navSection === 'favorites'
                  ? 'Favorite Games'
                  : navSection === 'recent'
                  ? 'Recently Played'
                  : 'Game Library'}
              </h2>
              <span className="text-xs text-slate-400 tabular-nums">
                {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter by category"
                className="flex items-center gap-1 p-1 bg-[#131C2E] border border-slate-800 rounded-xl overflow-x-auto"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      category === cat
                        ? 'bg-slate-800 text-amber-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games..."
                  aria-label="Search games"
                  className="w-full pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 bg-[#131C2E] border border-slate-800 rounded-xl focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-[#131C2E] border border-slate-800 rounded-xl overflow-hidden animate-pulse"
                >
                  <div className="aspect-[4/3] bg-slate-800/70" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-800 rounded w-2/3" />
                    <div className="h-3 bg-slate-800 rounded w-1/2" />
                    <div className="h-9 bg-slate-800 rounded-lg mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div className="bg-[#131C2E] border border-slate-800 rounded-2xl p-10 text-center max-w-lg mx-auto my-8">
              <p className="text-sm text-rose-300 mb-4">{loadError}</p>
              <button
                type="button"
                onClick={loadCatalog}
                className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg cursor-pointer"
              >
                Retry Loading Catalog
              </button>
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="bg-[#131C2E] border border-slate-800 rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-slate-200 mb-1">No matching games found</p>
              <p className="text-sm text-slate-400 mb-5">
                {navSection === 'favorites'
                  ? 'Mark games as favorites to keep quick access to them here.'
                  : navSection === 'recent'
                  ? 'Launch any game from the catalog and it will appear here.'
                  : 'Try clearing your search term or selecting All categories.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setNavSection('all');
                  setCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg cursor-pointer"
              >
                Show All Games
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredGames.map((game) => {
                const isFav = favorites.includes(game.id);
                const isPlaying = activeGameId === game.id;
                return (
                  <article
                    key={game.id}
                    className={`group bg-[#131C2E] border rounded-xl overflow-hidden flex flex-col transition-colors duration-150 ${
                      isPlaying
                        ? 'border-amber-500'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleLaunchGame(game)}
                      className="aspect-[4/3] w-full overflow-hidden bg-[#0F172A] block text-left cursor-pointer"
                      aria-label={`Launch ${game.title}`}
                    >
                      <GameCoverArtwork
                        title={game.title}
                        thumbnail={game.thumbnail}
                        coverStyle={game.coverStyle}
                      />
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-base font-semibold text-slate-50 truncate">
                          {game.title}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleFavorite(game.id)}
                            aria-label={isFav ? `Remove ${game.title} from favorites` : `Favorite ${game.title}`}
                            className="p-1.5 -mr-1 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`}
                            />
                          </button>
                          {game.isCustom && (
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomGame(game.id)}
                              aria-label={`Remove ${game.title}`}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3 truncate">
                        <span>{game.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{game.controls}</span>
                      </div>

                      <p className="text-sm text-slate-300 line-clamp-2 mb-4 flex-1">
                        {game.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => handleLaunchGame(game)}
                        className={`w-full py-2.5 px-4 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isPlaying
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-800 text-slate-100 hover:bg-amber-500 hover:text-slate-950'
                        }`}
                      >
                        {isPlaying ? 'Now Playing' : 'Play Game'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>ArcadeVault · Pure HTML, CSS, JavaScript & JSON Iframe Catalog</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setShowJsonModal(true)}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Inspect games.json
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Add Custom Iframe
            </button>
          </div>
        </div>
      </footer>

      {showAddModal && (
        <AddGameModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomGame}
        />
      )}

      {showJsonModal && (
        <JsonCatalogModal
          games={allGames}
          onClose={() => setShowJsonModal(false)}
        />
      )}
    </div>
  );
}
