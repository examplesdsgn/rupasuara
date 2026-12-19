import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  EyeOff,
  MapPin,
  Copy,
  Check,
} from 'lucide-react';
import { ARTEFACTS, MEDIUM_COLORS } from './data/artefacts';
import ArtworkVisual from './components/ArtworkVisual';

export default function App() {
  const [items, setItems] = useState(ARTEFACTS);
  const [search, setSearch] = useState('');
  const [selectedMedium, setSelectedMedium] = useState('Semua');
  const [activeItem, setActiveItem] = useState(null);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [showPins, setShowPins] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [activeTab, setActiveTab] = useState('cerita');
  const [copiedHex, setCopiedHex] = useState(null);
  const [showContribute, setShowContribute] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchMedium =
        selectedMedium === 'Semua' || item.medium === selectedMedium;
      const q = search.toLowerCase();
      const matchSearch =
        item.title.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q) ||
        item.story.toLowerCase().includes(q) ||
        item.theme.toLowerCase().includes(q);
      return matchMedium && matchSearch;
    });
  }, [items, search, selectedMedium]);

  const openDetail = (item) => {
    setActiveItem(item);
    setActiveHotspot(item.hotspots?.[0] || null);
    setZoom(1);
    setShowPins(true);
    setActiveTab('cerita');
  };

  const handleCopyHex = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#18181B] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#F8F7F4]/90 backdrop-blur border-b border-[#E2E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-serif text-2xl font-bold tracking-tight">
              Rupa<span className="text-[#B84A39]">Suara</span>
            </span>
            <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-zinc-600">
              <button className="text-[#18181B]">Eksplorasi</button>
              <button className="hover:text-[#18181B]">Linimasa</button>
              <button className="hover:text-[#18181B]">Seri</button>
              <button className="hover:text-[#18181B]">Tentang</button>
            </nav>
          </div>
          <button
            onClick={() => setShowContribute(true)}
            className="inline-flex items-center gap-1.5 bg-[#18181B] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition"
          >
            <Plus className="w-4 h-4" /> Kirim Karya
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8 border-b border-[#E2E0D8]">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
          Arsip Hidup Desain Visual Indonesia
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl max-w-3xl leading-tight mb-4">
          Sebuah arsip eksplorasi suara, identitas, dan pesan di balik medium cetak, jalanan, dan digital.
        </h1>
        <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mt-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, kreator, atau tema..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E0D8] rounded-lg text-sm focus:outline-none focus:border-[#18181B]"
            />
          </div>
        </div>
        <p className="font-mono text-xs text-zinc-500 mt-3">
          Menampilkan {filteredItems.length} artefak terkurasi
        </p>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-2">
        {['Semua', 'Media Cetak', 'Visual Jalanan', 'Media Digital'].map((med) => (
          <button
            key={med}
            onClick={() => setSelectedMedium(med)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition ${
              selectedMedium === med
                ? 'bg-[#18181B] text-white border-[#18181B]'
                : 'bg-white text-zinc-700 border-[#E2E0D8] hover:border-zinc-400'
            }`}
          >
            {med}
          </button>
        ))}
      </section>

      {/* Masonry Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => openDetail(item)}
              className="break-inside-avoid bg-white border border-[#E2E0D8] rounded-xl overflow-hidden cursor-pointer group hover:shadow-md transition"
            >
              <div className="relative overflow-hidden">
                <ArtworkVisual item={item} />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                      MEDIUM_COLORS[item.medium] || 'bg-zinc-800 text-white'
                    }`}
                  >
                    {item.medium}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {item.year}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-semibold group-hover:text-[#B84A39] transition">
                  {item.title}
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  {item.creator} • {item.location}
                </p>
                <div className="mt-3 pt-3 border-t border-[#E2E0D8] flex items-center text-xs font-mono text-zinc-500">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-[#B84A39]" />
                  {item.hotspots.length} Anotasi Makna
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Modal Detail & Kanvas Interaktif */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F8F7F4] w-full max-w-6xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col lg:flex-row border border-[#E2E0D8]">
            <div className="relative lg:w-[60%] bg-zinc-900 flex items-center justify-center min-h-[360px] overflow-hidden p-6">
              <div
                className="relative w-full max-w-md transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              >
                <ArtworkVisual item={activeItem} />
                {showPins &&
                  activeItem.hotspots.map((pin) => (
                    <button
                      key={pin.id}
                      onClick={() => setActiveHotspot(pin)}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center shadow-lg border-2 border-white transition ${
                        activeHotspot?.id === pin.id
                          ? 'bg-[#B84A39] text-white scale-110'
                          : 'bg-white text-[#18181B]'
                      }`}
                    >
                      {pin.id}
                    </button>
                  ))}
              </div>

              {showPins && activeHotspot && (
                <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-72 bg-white/95 backdrop-blur p-3.5 rounded-xl shadow-lg border border-[#E2E0D8]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#B84A39] font-semibold">
                    Pin #{activeHotspot.id} • {activeHotspot.category}
                  </span>
                  <h4 className="font-serif font-bold text-base mt-0.5">
                    {activeHotspot.title}
                  </h4>
                  <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                    {activeHotspot.desc}
                  </p>
                </div>
              )}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white/95 px-2 py-1.5 rounded-full shadow-lg border border-[#E2E0D8]">
                <button
                  onClick={() => setZoom((z) => Math.min(z + 0.25, 2))}
                  className="p-1.5 hover:bg-zinc-100 rounded-full"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(z - 0.25, 0.75))}
                  className="p-1.5 hover:bg-zinc-100 rounded-full"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom(1)}
                  className="p-1.5 hover:bg-zinc-100 rounded-full"
                  title="Reset Zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <div className="w-px h-4 bg-zinc-200 mx-1" />
                <button
                  onClick={() => setShowPins((s) => !s)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full hover:bg-zinc-100"
                >
                  {showPins ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  Pin {showPins ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <div className="lg:w-[40%] flex flex-col bg-white overflow-y-auto max-h-[50vh] lg:max-h-[92vh]">
              <div className="p-5 border-b border-[#E2E0D8] flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded mb-2 ${
                      MEDIUM_COLORS[activeItem.medium]
                    }`}
                  >
                    {activeItem.medium} • {activeItem.theme}
                  </span>
                  <h2 className="font-serif text-2xl font-bold leading-snug">
                    {activeItem.title}
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    {activeItem.creator} ({activeItem.year}) — {activeItem.location}
                  </p>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-1.5 hover:bg-zinc-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex border-b border-[#E2E0D8] px-5 text-sm font-medium">
                {[
                  { id: 'cerita', label: 'Cerita & Pesan' },
                  { id: 'anotasi', label: `Anotasi (${activeItem.hotspots.length})` },
                  { id: 'anatomi', label: 'Anatomi Desain' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 mr-5 border-b-2 transition ${
                      activeTab === tab.id
                        ? 'border-[#18181B] text-[#18181B]'
                        : 'border-transparent text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 flex-1 text-sm leading-relaxed text-zinc-700">
                {activeTab === 'cerita' && (
                  <div className="space-y-4">
                    <p>{activeItem.story}</p>
                    <div className="p-3.5 bg-[#F8F7F4] rounded-lg border border-[#E2E0D8] text-xs">
                      <span className="font-mono uppercase text-zinc-500 block mb-1">
                        Sumber Koleksi
                      </span>
                      {activeItem.source}
                    </div>
                  </div>
                )}

                {activeTab === 'anotasi' && (
                  <div className="space-y-3">
                    {activeItem.hotspots.map((pin) => (
                      <button
                        key={pin.id}
                        onClick={() => {
                          setShowPins(true);
                          setActiveHotspot(pin);
                        }}
                        className={`w-full text-left p-3 rounded-lg border transition ${
                          activeHotspot?.id === pin.id
                            ? 'border-[#B84A39] bg-[#B84A39]/5'
                            : 'border-[#E2E0D8] hover:border-zinc-400'
                        }`}
                      >
                        <div className="font-mono text-xs text-[#B84A39] font-semibold">
                          #{pin.id} • {pin.category}
                        </div>
                        <div className="font-serif font-bold text-base">{pin.title}</div>
                        <p className="text-xs text-zinc-600 mt-1">{pin.desc}</p>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'anatomi' && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-mono text-xs uppercase text-zinc-500 mb-2">
                        Palet Warna Dominan (Klik untuk salin)
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeItem.palette.map((hex) => (
                          <button
                            key={hex}
                            onClick={() => handleCopyHex(hex)}
                            className="inline-flex items-center gap-2 px-2.5 py-1.5 border border-[#E2E0D8] rounded-lg text-xs font-mono hover:bg-zinc-50"
                          >
                            <span
                              className="w-4 h-4 rounded-sm border border-black/10"
                              style={{ backgroundColor: hex }}
                            />
                            {hex}
                            {copiedHex === hex ? (
                              <Check className="w-3.5 h-3.5 text-green-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-zinc-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase text-zinc-500 mb-1">Tipografi</h4>
                      <p>{activeItem.typography}</p>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase text-zinc-500 mb-1">Teknik Produksi</h4>
                      <p>{activeItem.technique}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Kontribusi */}
      {showContribute && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 border border-[#E2E0D8]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-2xl font-bold">Kirim Artefak Baru</h3>
              <button
                onClick={() => setShowContribute(false)}
                className="p-1 hover:bg-zinc-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.target);
                const newItem = {
                  id: `custom-${Date.now()}`,
                  title: fd.get('title'),
                  creator: fd.get('creator') || 'Anonim',
                  year: fd.get('year') || '2026',
                  era: 'Kontemporer (2020-an)',
                  medium: fd.get('medium'),
                  theme: 'Ekonomi & Keseharian',
                  location: fd.get('location') || 'Indonesia',
                  aspect: 'aspect-[4/3]',
                  story: fd.get('story'),
                  palette: ['#2554A3', '#18181B'],
                  typography: 'Kontribusi Publik',
                  technique: 'Dokumentasi Lapangan',
                  source: 'Kiriman Komunitas',
                  hotspots: [
                    {
                      id: 1,
                      x: 50,
                      y: 50,
                      category: 'Catatan Kontributor',
                      title: 'Makna Utama',
                      desc: fd.get('story'),
                    },
                  ],
                };
                setItems([newItem, ...items]);
                setShowContribute(false);
              }}
              className="space-y-3 text-sm"
            >
              <input
                name="title"
                required
                placeholder="Judul karya..."
                className="w-full px-3 py-2 border border-[#E2E0D8] rounded-lg"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  name="creator"
                  placeholder="Kreator / Anonim"
                  className="px-3 py-2 border border-[#E2E0D8] rounded-lg"
                />
                <input
                  name="year"
                  placeholder="Tahun (mis: 2024)"
                  className="px-3 py-2 border border-[#E2E0D8] rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  name="medium"
                  className="px-3 py-2 border border-[#E2E0D8] rounded-lg bg-white"
                >
                  <option>Media Cetak</option>
                  <option>Visual Jalanan</option>
                  <option>Media Digital</option>
                </select>
                <input
                  name="location"
                  placeholder="Kota / Provinsi"
                  className="px-3 py-2 border border-[#E2E0D8] rounded-lg"
                />
              </div>
              <textarea
                name="story"
                required
                rows={3}
                placeholder="Ceritakan konteks & makna di balik karya ini..."
                className="w-full px-3 py-2 border border-[#E2E0D8] rounded-lg"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowContribute(false)}
                  className="px-4 py-2 border border-[#E2E0D8] rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#18181B] text-white rounded-lg"
                >
                  Tambahkan ke Galeri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
