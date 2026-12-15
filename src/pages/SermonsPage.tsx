import React, { useState, useMemo, useEffect } from 'react';
import { Sermon } from '../types';
import { SERMONS_DATA } from '../data/churchData';
import { YouTubeLivePlayer } from '../components/YouTubeLivePlayer';

interface SermonsPageProps {
  onPlayAudio: (sermon: Sermon) => void;
  onOpenVideo: (sermon: Sermon) => void;
  onOpenLiveService?: () => void;
  isLive?: boolean;
  liveSermon?: Sermon;
}

export const SermonsPage: React.FC<SermonsPageProps> = ({
  onPlayAudio,
  onOpenVideo,
  onOpenLiveService,
  isLive = false,
  liveSermon
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedExcerpts, setExpandedExcerpts] = useState<{ [id: string]: boolean }>({});
  const [downloadedNoteId, setDownloadedNoteId] = useState<string | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Messages' },
    { id: 'sunday', label: 'Sunday Services' },
    { id: 'series', label: 'Faith & Victory Series' },
    { id: 'midweek', label: 'Midweek & Breakthrough' },
    { id: 'guest', label: 'Guest Ministers & Bishops' }
  ];

  const allSermonsList = useMemo(() => {
    if (isLive && liveSermon) {
      return [liveSermon, ...SERMONS_DATA];
    }
    return SERMONS_DATA;
  }, [isLive, liveSermon]);

  const filteredSermons = useMemo(() => {
    return allSermonsList.filter((sermon) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        sermon.category === selectedCategory ||
        (isLive && sermon.isLive);
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sermon.title.toLowerCase().includes(q) ||
        sermon.speaker.toLowerCase().includes(q) ||
        sermon.scripture.toLowerCase().includes(q) ||
        sermon.description.toLowerCase().includes(q) ||
        (sermon.series && sermon.series.toLowerCase().includes(q)) ||
        (sermon.keyPoints && sermon.keyPoints.some((pt) => pt.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [allSermonsList, searchQuery, selectedCategory, isLive]);

  const toggleExcerpt = (id: string) => {
    setExpandedExcerpts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const featuredSermon = isLive && liveSermon ? liveSermon : SERMONS_DATA[0];

  return (
    <div className="flex flex-col w-full">
      {/* Hero & Search Header */}
      <section className="relative bg-[#122b44] text-[#ffffff] overflow-hidden pb-16 pt-12 border-b border-[#c59331]/20">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#fec65f] blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#7d5800] blur-3xl"></div>
        </div>

        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffffff]/10 w-fit">
              <span className="material-symbols-outlined text-[#f5bd58] text-sm">auto_stories</span>
              <span className="text-xs uppercase tracking-wider text-[#ffdea9] font-bold">
                Spiritual Nourishment • AIC Nuru Kitale, Kenya
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#ffffff] tracking-tight">
              Sermons &amp; Media Archives
            </h1>
            <p className="text-base text-[#b1c8e8] leading-relaxed">
              Equipping your faith journey with weekly expository teachings, Sunday Cathedral worship services, and recorded preaching from AIC Nuru Kitale (@aicnurukitale-kenya68). Rooted in God’s truth, shining Christ’s light across Trans-Nzoia.
            </p>
          </div>

          {/* Live Status Bar Strip */}
          <div className="mt-6">
            <button
              onClick={onOpenLiveService}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                isLive
                  ? 'bg-red-600 border-red-500 text-white shadow-lg animate-pulse'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {isLive ? (
                <>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                  </span>
                  <span>🔴 SUNDAY SERVICE IS STREAMING LIVE NOW — CLICK TO WATCH</span>
                </>
              ) : (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                  <span>Sunday Cathedral Live Stream: Every Sunday 8:00 AM &amp; 10:30 AM (Offline)</span>
                  <span className="text-amber-300 ml-1">View Schedule →</span>
                </>
              )}
            </button>
          </div>

          {/* Search & Topic Filter */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-2xl bg-[#ffffff] rounded-2xl shadow-xl p-2 flex items-center gap-2 border border-[#cadcf2]">
              <span className="material-symbols-outlined text-[#74777e] ml-2 text-2xl">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search preaching by title, preacher (Bishop Tarus, Rev. Kimani), scripture..."
                className="w-full bg-transparent text-[#0b1d2d] text-sm md:text-base placeholder:text-[#74777e] focus:outline-none px-2"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-[#74777e] hover:text-[#0b1d2d] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              )}
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl bg-[#c59331] text-[#00162c] font-bold text-xs hover:bg-[#fec65f] transition-colors shrink-0 shadow cursor-pointer"
              >
                Search
              </button>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#c59331] text-[#00162c] shadow-md'
                        : 'bg-[#ffffff]/15 text-[#ffffff] hover:bg-[#ffffff]/25'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sermon Banner: Recorded Preaching Already on Channel */}
      <section className="w-full max-w-[1240px] mx-auto px-4 md:px-8 -mt-8 relative z-20 mb-16">
        <div className="bg-[#ffffff] rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-[#cadcf2]">
          {/* Media Aspect Left */}
          {isLive ? (
            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[460px] bg-[#000000] flex flex-col justify-between overflow-hidden">
              {/* Direct Embed Live Stream Player that Jumps to Live Edge */}
              <div className="relative flex-1 w-full aspect-video min-h-[340px]">
                <YouTubeLivePlayer
                  videoId={featuredSermon.youtubeId || 'lgy7cLRN1mw'}
                  title={featuredSermon.title}
                  isLive={true}
                  autoPlay={true}
                  initialMuted={true}
                  onOpenTheater={() => onOpenVideo(featuredSermon)}
                />
              </div>

              <div className="p-3 bg-[#00162c]/95 text-white flex items-center justify-between text-xs border-t border-white/10">
                <span className="text-[11px] text-[#ffdea9] truncate">
                  Now Playing: {featuredSermon.title}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${featuredSermon.youtubeId || 'lgy7cLRN1mw'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-amber-300 hover:text-white font-semibold flex items-center gap-1 shrink-0 ml-2"
                >
                  <span>Open on YouTube</span>
                  <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[460px] bg-[#00162c] flex flex-col justify-end p-6 md:p-10">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${featuredSermon.thumbnail}')`
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#00162c] via-[#00162c]/65 to-transparent"></div>
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c59331] text-[#00162c] text-xs font-bold">
                    Featured Preaching
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#ffffff]/20 backdrop-blur-md text-[#ffffff] text-xs font-semibold">
                    {featuredSermon.series || 'Pulpit Series'} • {featuredSermon.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#ffffff]/20 backdrop-blur-md text-[#ffffff] text-xs font-semibold">
                    {featuredSermon.date}
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#ffffff] font-bold leading-tight">
                  {featuredSermon.title}
                </h2>
                <p className="text-sm text-[#b1c8e8] line-clamp-2">
                  {featuredSermon.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onOpenVideo(featuredSermon)}
                    className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      play_circle
                    </span>
                    <span>Watch Preaching Video</span>
                  </button>
                  <button
                    onClick={() => onPlayAudio(featuredSermon)}
                    className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">headphones</span>
                    <span>Listen Audio (MP3)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Series Overview Right */}
          <div className="lg:col-span-5 bg-[#f7f9ff] p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#cadcf2]">
                <div>
                  <p className="text-xs text-[#7d5800] font-bold uppercase tracking-wider">
                    {isLive ? '🔴 Altar Broadcast Live' : 'Cathedral Pulpit'}
                  </p>
                  <h3 className="font-serif text-lg text-[#00162c] font-bold">
                    {isLive ? 'Sunday Sanctuary Service' : 'Word & Spiritual Foundation'}
                  </h3>
                </div>
                <span className={`material-symbols-outlined text-2xl ${isLive ? 'text-red-600 animate-pulse' : 'text-[#c59331]'}`}>
                  {isLive ? 'sensors' : 'menu_book'}
                </span>
              </div>

              {/* Scripture or Live Callout */}
              <div className="bg-[#ffffff] p-4 rounded-xl border border-[#cadcf2] space-y-1.5 shadow-sm">
                <p className="font-serif text-sm italic text-[#00162c] leading-relaxed">
                  {isLive
                    ? '“Let your light shine before men, that they may see your good works and glorify your Father in heaven.”'
                    : '“Fight the good fight of the faith. Take hold of the eternal life to which you were called...”'}
                </p>
                <p className="text-xs text-[#7d5800] font-bold tracking-wide">
                  {isLive ? 'MATTHEW 5:16 • HEBREWS 10:25' : '1 TIMOTHY 6:12 / JUDE 1:3'}
                </p>
              </div>

              {/* Preaching schedule highlights */}
              <div className="space-y-2.5 pt-2">
                <p className="text-xs text-[#43474d] font-bold uppercase tracking-wider">
                  {isLive ? 'Service Leadership Pulpit' : 'AIC Nuru Ministry Preachers'}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ffffff] border border-[#cadcf2] shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#fec65f] text-[#755100] flex items-center justify-center text-xs font-bold">1</span>
                      <span className="text-xs text-[#00162c] font-bold">Bishop Dr. Benjamin Tarus</span>
                    </div>
                    <span className="text-[10px] text-[#2b8c67] font-bold bg-[#eaf5f0] px-2 py-0.5 rounded">Bishop AIC</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ffffff] border border-[#cadcf2] shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#fec65f] text-[#755100] flex items-center justify-center text-xs font-bold">2</span>
                      <span className="text-xs text-[#00162c] font-bold">Rev. Harrison Kimani</span>
                    </div>
                    <span className="text-[10px] text-[#7d5800] font-bold bg-[#ffdea9] px-2 py-0.5 rounded">Senior Pastor</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ffffff] border border-[#cadcf2] shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#c59331] text-[#00162c] flex items-center justify-center text-xs font-bold">3</span>
                      <span className="text-xs text-[#00162c] font-bold">Rev. Samuel Moso</span>
                    </div>
                    <span className="text-[10px] text-[#00162c] font-bold bg-[#cadcf2] px-2 py-0.5 rounded">Reverend</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ffffff] border border-[#cadcf2]">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#cadcf2] text-[#43474d] flex items-center justify-center text-xs font-bold">4</span>
                      <span className="text-xs text-[#43474d]">Rev. Ndung'u &amp; Pst. Rotich</span>
                    </div>
                    <span className="text-[10px] text-[#74777e] font-semibold">Associate Pastors</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between text-xs text-[#43474d] border-t border-[#cadcf2]/60">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-[#7d5800]">schedule</span>
                <span>Sundays 8:00 AM &amp; 10:30 AM</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-[#7d5800]">videocam</span>
                <span>YouTube Live Stream</span>
              </span>
            </div>
          </div>
        </div>
      </section>


      {/* Sermons Grid Section */}
      <section className="w-full max-w-[1240px] mx-auto px-4 md:px-8 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs text-[#7d5800] uppercase font-bold tracking-wider">The Pulpit Archive</p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#00162c] font-bold">
              Recent Sermons & Expositions
            </h2>
          </div>
          <span className="text-xs text-[#43474d]">
            Showing {filteredSermons.length} of {SERMONS_DATA.length} messages
          </span>
        </div>

        {filteredSermons.length === 0 ? (
          <div className="p-12 text-center bg-[#ffffff] rounded-2xl border border-[#cadcf2] space-y-3">
            <span className="material-symbols-outlined text-4xl text-[#7d5800]">search_off</span>
            <p className="font-serif text-lg font-bold text-[#00162c]">No sermons found matching "{searchQuery}"</p>
            <p className="text-xs text-[#43474d]">Try clearing your search query or selecting "All Sermons".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#00162c] text-[#ffffff] text-xs font-bold hover:bg-[#122b44] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSermons.map((sermon) => {
              const isExcerptOpen = expandedExcerpts[sermon.id] || false;
              return (
                <article
                  key={sermon.id}
                  className="bg-[#ffffff] rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-[#cadcf2]/60"
                >
                  {/* Thumbnail & Play Overlay */}
                  <div className="relative aspect-video w-full bg-[#00162c] overflow-hidden group">
                    <img
                      src={sermon.thumbnail}
                      alt={sermon.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-[#00162c]/20 group-hover:bg-[#00162c]/35 transition-colors"></div>

                    <div className="absolute top-3 left-3 flex gap-2 items-center flex-wrap">
                      {sermon.isLive ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-[#ffffff] text-[11px] font-bold shadow">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                          <span>LIVE STREAM</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-[#00162c]/85 backdrop-blur-md text-[#ffffff] text-[11px] font-semibold">
                          {sermon.category === 'series'
                            ? 'Sermon Series'
                            : sermon.category === 'guest'
                            ? 'Special Ministry'
                            : sermon.category === 'midweek'
                            ? 'Midweek Teaching'
                            : 'Sunday Service'}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded-full bg-[#c59331] text-[#00162c] text-[11px] font-bold">
                        {sermon.duration}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenVideo(sermon)}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      aria-label={`Play ${sermon.title}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-[#ffffff]/90 text-[#00162c] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#c59331] group-hover:text-[#00162c] transition-all">
                        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                          play_arrow
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-[#43474d]">
                        <span className="flex items-center gap-1 text-[#7d5800] font-bold">
                          <span className="material-symbols-outlined text-sm">bookmark</span>
                          <span>{sermon.scripture}</span>
                        </span>
                        <span>{sermon.date}</span>
                      </div>

                      <h3
                        onClick={() => onOpenVideo(sermon)}
                        className="font-serif text-lg font-bold text-[#00162c] hover:text-[#7d5800] transition-colors cursor-pointer line-clamp-2"
                      >
                        {sermon.title}
                      </h3>

                      <p className="text-xs text-[#43474d] flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-[#7d5800]">person</span>
                        <span>{sermon.speaker} ({sermon.speakerRole})</span>
                      </p>

                      <p className="text-xs text-[#43474d] line-clamp-2 leading-relaxed">
                        {sermon.description}
                      </p>
                    </div>

                    {/* Transcript Accordion */}
                    <div className="pt-2 border-t border-[#cadcf2]/50">
                      <button
                        onClick={() => toggleExcerpt(sermon.id)}
                        className="text-xs text-[#7d5800] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">description</span>
                        <span>{isExcerptOpen ? 'Hide Key Excerpt' : 'Read Key Excerpt'}</span>
                        <span className="material-symbols-outlined text-xs">
                          {isExcerptOpen ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>

                      {isExcerptOpen && (
                        <div className="mt-2 p-3 rounded-xl bg-[#fdfbf7] border border-[#cadcf2] text-xs font-serif italic text-[#00162c] leading-relaxed animate-fadeIn">
                          {sermon.excerpt}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex items-center justify-between border-t border-[#cadcf2]/50">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onPlayAudio(sermon)}
                          className="px-3 py-1.5 rounded-lg bg-[#e4efff] text-[#00162c] text-xs font-bold hover:bg-[#c59331] hover:text-[#00162c] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">headphones</span>
                          <span>Listen</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDownloadedNoteId(sermon.id);
                            setTimeout(() => {
                              setDownloadedNoteId((prev) => (prev === sermon.id ? null : prev));
                            }, 3000);
                          }}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                            downloadedNoteId === sermon.id
                              ? 'text-[#2b8c67] bg-[#eaf5f0]'
                              : 'text-[#43474d] hover:text-[#00162c] hover:bg-[#e4efff]'
                          }`}
                          title="Download Study Notes (PDF)"
                        >
                          <span className="material-symbols-outlined text-xl">
                            {downloadedNoteId === sermon.id ? 'check_circle' : 'picture_as_pdf'}
                          </span>
                          {downloadedNoteId === sermon.id && (
                            <span className="text-[10px] font-bold">Saved</span>
                          )}
                        </button>
                      </div>

                      <button
                        onClick={() => onOpenVideo(sermon)}
                        className={`text-xs font-bold flex items-center gap-1 cursor-pointer ${
                          sermon.isLive ? 'text-red-600 hover:text-red-700 font-extrabold' : 'text-[#7d5800] hover:text-[#00162c]'
                        }`}
                      >
                        <span>{sermon.isLive ? '🔴 Watch Live Stream' : 'Watch HD'}</span>
                        <span className="material-symbols-outlined text-xs">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
