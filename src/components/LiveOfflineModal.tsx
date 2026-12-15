import React from 'react';
import { Sermon } from '../types';

interface LiveOfflineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWatchLatestSermon: (sermon: Sermon) => void;
  onWatchLiveAnyway: () => void;
  latestSermon: Sermon;
  isSimulatedLive: boolean;
  onToggleSimulatedLive: () => void;
}

export const LiveOfflineModal: React.FC<LiveOfflineModalProps> = ({
  isOpen,
  onClose,
  onWatchLatestSermon,
  onWatchLiveAnyway,
  latestSermon,
  isSimulatedLive,
  onToggleSimulatedLive
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00162c]/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#ffffff] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        {/* Header */}
        <div className="p-5 bg-[#00162c] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
              <span className="material-symbols-outlined text-[18px]">videocam_off</span>
            </span>
            <div>
              <h3 className="font-serif text-base font-bold text-white">AIC Nuru Kitale Live Stream</h3>
              <p className="text-[11px] text-[#ffdea9]">Main Cathedral Sanctuary Broadcast</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Status Indicator */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Broadcast Status: Currently Offline
              </span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-200/70 px-2.5 py-0.5 rounded-full">
              Sundays Only
            </span>
          </div>

          <div className="space-y-2">
            <h4 className="font-serif text-lg font-bold text-[#00162c]">
              There is No Live Broadcast in Progress Right Now
            </h4>
            <p className="text-xs text-[#43474d] leading-relaxed">
              Our pastoral media team broadcasts live from the AIC Nuru Kitale Cathedral altar every Sunday morning. Outside service hours, our preaching recordings and choral music remain available in full HD.
            </p>
          </div>

          {/* Broadcast Timetable */}
          <div className="bg-[#f7f9ff] p-4 rounded-xl border border-[#cadcf2] space-y-2.5 text-xs text-[#00162c]">
            <p className="font-bold text-[#7d5800] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">schedule</span>
              <span>Sunday Cathedral Live Timetable (EAT / Kenya Time)</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <p className="font-bold text-[#00162c]">1st Service (English)</p>
                <p className="text-slate-600 text-[11px]">8:00 AM – 10:15 AM</p>
              </div>
              <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                <p className="font-bold text-[#00162c]">2nd Service (Kiswahili)</p>
                <p className="text-slate-600 text-[11px]">10:30 AM – 1:00 PM</p>
              </div>
            </div>
          </div>

          {/* Featured Latest Sermon Preview */}
          <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-center gap-3">
            <img
              src={latestSermon.thumbnail}
              alt={latestSermon.title}
              className="w-16 h-12 object-cover rounded-lg shrink-0 shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[10px] uppercase font-bold text-[#7d5800]">Latest Uploaded Sermon</span>
              <p className="text-xs font-bold text-[#00162c] truncate">{latestSermon.title}</p>
              <p className="text-[11px] text-slate-500 truncate">{latestSermon.speaker}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            <button
              onClick={() => {
                onClose();
                onWatchLatestSermon(latestSermon);
              }}
              className="w-full py-3 rounded-xl bg-[#00162c] hover:bg-[#122b44] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <span className="material-symbols-outlined text-lg">play_arrow</span>
              <span>Watch Latest Sermon: {latestSermon.title}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onClose();
                  onWatchLiveAnyway();
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">smart_display</span>
                <span>Check Live Channel Feed</span>
              </button>

              <button
                onClick={onToggleSimulatedLive}
                className="px-3 py-2.5 rounded-xl border border-dashed border-red-400 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors shrink-0 cursor-pointer flex items-center gap-1"
                title="Toggle Live simulation to see red blinking button"
              >
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>{isSimulatedLive ? 'Set Offline' : 'Test Live: ON'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
