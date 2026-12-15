import React, { useState, useEffect } from 'react';
import { Sermon } from '../types';
import { YouTubeLivePlayer } from './YouTubeLivePlayer';

export interface VideoFeedOption {
  id: string;
  label: string;
}

interface VideoModalProps {
  sermon: Sermon | null;
  onClose: () => void;
  onPlayAudioInstead: (sermon: Sermon) => void;
  liveFeeds?: VideoFeedOption[];
}

export const VideoModal: React.FC<VideoModalProps> = ({
  sermon,
  onClose,
  onPlayAudioInstead,
  liveFeeds
}) => {
  const [activeTab, setActiveTab] = useState<'video' | 'notes' | 'scripture'>('video');
  const [copiedLink, setCopiedLink] = useState(false);
  const [notesDownloaded, setNotesDownloaded] = useState(false);
  const [playerKey, setPlayerKey] = useState(0);
  const [activeVideoId, setActiveVideoId] = useState<string>(sermon?.youtubeId || 'lgy7cLRN1mw');

  useEffect(() => {
    if (sermon?.youtubeId) {
      setActiveVideoId(sermon.youtubeId);
    }
    setNotesDownloaded(false);
  }, [sermon?.youtubeId]);

  if (!sermon) return null;

  const isLive = Boolean(sermon.isLive || sermon.id === 'sermon-live');
  const currentVideoId = activeVideoId || sermon.youtubeId || 'lgy7cLRN1mw';

  const feedOptions: VideoFeedOption[] =
    liveFeeds && liveFeeds.length > 0
      ? liveFeeds
      : [
          {
            id: sermon.youtubeId || 'lgy7cLRN1mw',
            label: '🔴 Primary Live Sanctuary Stream'
          },
          {
            id: '0x7r5bn0Pog',
            label: '⛪ Sunday Service Archive'
          }
        ];

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore copy fallback failure gracefully
      }
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00162c]/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col border border-[#122b44]/10">
        {/* Modal Header */}
        <div className="p-4 md:px-6 bg-[#00162c] text-[#ffffff] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
              isLive ? 'bg-red-600 text-white animate-pulse' : 'bg-[#c59331] text-[#00162c]'
            }`}>
              {isLive ? '🔴 AIC Nuru Live Stream' : sermon.series || 'Sunday Sermon'}
            </span>
            <span className="text-xs text-[#ffdea9] truncate">{sermon.scripture}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isLive && (
              <a
                href={`https://www.youtube.com/watch?v=${currentVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-xs text-white font-bold transition-colors"
                title="Watch on YouTube App / Tab"
              >
                <span className="material-symbols-outlined text-sm">open_in_new</span>
                <span className="hidden sm:inline">Watch on YouTube</span>
              </a>
            )}
            <button
              onClick={() => {
                onClose();
                onPlayAudioInstead(sermon);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#ffffff]/10 hover:bg-[#ffffff]/20 text-xs text-[#ffffff] font-semibold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">headphones</span>
              <span>Audio Only</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full text-[#b1c8e8] hover:text-[#ffffff] hover:bg-[#ffffff]/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1">
          {/* Live Feed Selection Bar */}
          {isLive && (
            <div className="bg-[#05111f] px-4 py-2 border-b border-amber-500/20 text-white flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">sensors</span>
                  <span>Live Broadcasts:</span>
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {feedOptions.map((feed) => (
                    <button
                      key={feed.id}
                      type="button"
                      onClick={() => {
                        setActiveVideoId(feed.id);
                        setPlayerKey((k) => k + 1);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        currentVideoId === feed.id
                          ? 'bg-red-600 text-white shadow-md'
                          : 'bg-white/10 hover:bg-white/20 text-slate-300'
                      }`}
                    >
                      {currentVideoId === feed.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      )}
                      <span>{feed.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPlayerKey((k) => k + 1)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                title="Reload Live Feed"
              >
                <span className="material-symbols-outlined text-sm">refresh</span>
                <span>Reload</span>
              </button>
            </div>
          )}

          {/* YouTube Video Embed Player */}
          <div className="relative aspect-video w-full bg-[#000000] overflow-hidden">
            {isLive ? (
              <YouTubeLivePlayer
                key={`${currentVideoId}-${playerKey}`}
                videoId={currentVideoId}
                title={sermon.title}
                isLive={true}
                autoPlay={true}
                initialMuted={false}
              />
            ) : (
              <iframe
                key={`${currentVideoId}-${playerKey}`}
                src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                title={sermon.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            )}
          </div>

          {/* Stream Status Info Strip */}
          {isLive && (
            <div className="p-3 bg-[#061324] text-white flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/20 text-xs">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                </span>
                <span className="font-bold text-amber-300 uppercase tracking-wider text-[11px]">
                  Broadcasting Live: AIC Nuru Kitale Cathedral
                </span>
                <span className="text-slate-400 text-[11px] hidden sm:inline">
                  • If the video is paused on a thumbnail, tap the center or select Feed 1 or Feed 3 above!
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.youtube.com/watch?v=${currentVideoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">smart_display</span>
                  <span>Open in YouTube</span>
                </a>
                <a
                  href="https://www.youtube.com/@aicnurukitale-kenya68/live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-[#061324] text-xs font-bold flex items-center gap-1 shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">sensors</span>
                  <span>Channel Live Page</span>
                </a>
              </div>
            </div>
          )}

          {/* Sub Navigation Tabs */}
          <div className="border-b border-[#cadcf2] bg-[#f7f9ff] px-6 flex items-center gap-4">
            <button
              onClick={() => setActiveTab('video')}
              className={`py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'video'
                  ? 'border-[#c59331] text-[#00162c]'
                  : 'border-transparent text-[#43474d] hover:text-[#00162c]'
              }`}
            >
              Overview & Key Points
            </button>
            <button
              onClick={() => setActiveTab('scripture')}
              className={`py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'scripture'
                  ? 'border-[#c59331] text-[#00162c]'
                  : 'border-transparent text-[#43474d] hover:text-[#00162c]'
              }`}
            >
              Scripture Passage ({sermon.scripture})
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`py-3 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'notes'
                  ? 'border-[#c59331] text-[#00162c]'
                  : 'border-transparent text-[#43474d] hover:text-[#00162c]'
              }`}
            >
              Study Notes & PDF
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 space-y-6">
            {activeTab === 'video' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#00162c]">{sermon.title}</h3>
                  <p className="text-xs text-[#7d5800] font-bold mt-1">
                    Scripture Anchor: {sermon.scripture} • Date: {sermon.date}
                  </p>
                  <p className="text-sm text-[#43474d] mt-3 leading-relaxed">
                    {sermon.description}
                  </p>
                </div>

                {/* Key Takeaways */}
                <div className="bg-[#eef4ff] p-5 rounded-xl border border-[#d2e4fb] space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#00162c] flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#7d5800] text-sm">lightbulb</span>
                    <span>Core Teachings & Spiritual Action Steps</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#0b1d2d]">
                    {sermon.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#fec65f] text-[#755100] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pull Quote */}
                <div className="p-4 rounded-xl bg-[#fdfbf7] border-l-4 border-[#c59331] space-y-1">
                  <p className="font-serif italic text-sm text-[#00162c] leading-relaxed">
                    {sermon.excerpt}
                  </p>
                  <span className="text-xs font-bold uppercase text-[#7d5800] block">
                    — {sermon.speaker}
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'scripture' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#cadcf2]">
                  <h3 className="font-serif text-xl font-bold text-[#00162c]">
                    {sermon.scripture}
                  </h3>
                  <span className="px-2.5 py-1 rounded bg-[#e4efff] text-xs font-bold text-[#00162c]">
                    New International Version (NIV)
                  </span>
                </div>
                <div className="bg-[#f7f9ff] p-6 rounded-xl border border-[#d2e4fb] text-sm leading-loose text-[#0b1d2d] font-serif space-y-3">
                  <p>
                    <sup className="font-sans font-bold text-xs text-[#7d5800] mr-1">8</sup>
                    For you were once darkness, but now you are light in the Lord. Live as children of light
                  </p>
                  <p>
                    <sup className="font-sans font-bold text-xs text-[#7d5800] mr-1">9</sup>
                    (for the fruit of the light consists in all goodness, righteousness and truth)
                  </p>
                  <p>
                    <sup className="font-sans font-bold text-xs text-[#7d5800] mr-1">10</sup>
                    and find out what pleases the Lord.
                  </p>
                  <p>
                    <sup className="font-sans font-bold text-xs text-[#7d5800] mr-1">11</sup>
                    Have nothing to do with the fruitless deeds of darkness, but rather expose them.
                  </p>
                  <p>
                    <sup className="font-sans font-bold text-xs text-[#7d5800] mr-1">14</sup>
                    This is why it is said: “Wake up, sleeper, rise from the dead, and Christ will shine on you.”
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-[#e4efff] border border-[#cadcf2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#00162c] text-[#ffffff] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">picture_as_pdf</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#00162c]">{sermon.title} - Study Guide</h4>
                      <p className="text-xs text-[#43474d]">PDF Document • 4 Pages • Includes Jumuiya Cell Discussion Questions</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNotesDownloaded(true);
                      setTimeout(() => setNotesDownloaded(false), 4000);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#c59331] text-[#00162c] font-bold text-xs hover:bg-[#fec65f] transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                  >
                    <span className="material-symbols-outlined text-sm">
                      {notesDownloaded ? 'check_circle' : 'download'}
                    </span>
                    <span>{notesDownloaded ? 'Study Guide Ready' : 'Download PDF (1.4 MB)'}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#00162c]">Cell Group Discussion Prompts:</h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#43474d] leading-relaxed">
                    <li>In what areas of workplace or family life do believers face the subtle temptation to compromise?</li>
                    <li>How does recognizing our identity as 'Children of Light' empower our boldness in Kitale?</li>
                    <li>Spend time in your cell group praying for revival in our town and blessing one another.</li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#f7f9ff] border-t border-[#cadcf2] flex items-center justify-between">
          {copiedLink ? (
            <span className="text-xs text-[#2b8c67] font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">check</span>
              <span>Sermon link copied! Share with friends.</span>
            </span>
          ) : (
            <button
              onClick={handleCopyLink}
              className="text-xs text-[#00162c] font-bold flex items-center gap-1.5 hover:text-[#7d5800] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">share</span>
              <span>Share Sermon Link</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#00162c] text-[#ffffff] text-xs font-bold hover:bg-[#122b44] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
