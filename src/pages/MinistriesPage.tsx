import React, { useState, useEffect } from 'react';
import { MINISTRIES_DATA, CELL_GROUPS_DATA } from '../data/churchData';
import { Ministry, CellGroup } from '../types';

export const MinistriesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const [selectedMinistry, setSelectedMinistry] = useState<Ministry | null>(null);
  const [selectedCellGroup, setSelectedCellGroup] = useState<CellGroup | null>(null);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [targetName, setTargetName] = useState('');
  const [personName, setPersonName] = useState('');
  const [personPhone, setPersonPhone] = useState('');
  const [personNote, setPersonNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('');

  const handleOpenMinistryJoin = (name: string) => {
    setSelectedCellGroup(null);
    setTargetName(name);
    setPersonName('');
    setPersonPhone('');
    setPersonNote('');
    setSubmitted(false);
    setJoinModalOpen(true);
  };

  const handleOpenCellJoin = (cell: CellGroup) => {
    setSelectedCellGroup(cell);
    setTargetName(cell.name);
    setPersonName('');
    setPersonPhone('');
    setPersonNote('');
    setSubmitted(false);
    setJoinModalOpen(true);
  };

  const handleCloseModal = () => {
    setJoinModalOpen(false);
    setPersonName('');
    setPersonPhone('');
    setPersonNote('');
    setSubmitted(false);
    setSelectedCellGroup(null);
  };

  const handleSubmitJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCellGroup) {
      const formattedMessage = [
        'CELL GROUP FELLOWSHIP JOIN REQUEST',
        `Cell Group: ${selectedCellGroup.name}`,
        `Neighborhood: ${selectedCellGroup.neighborhood}`,
        `Cell Leader: ${selectedCellGroup.leader}`,
        `Member Name: ${personName.trim()}`,
        `Phone Number: ${personPhone.trim()}`,
        `Message / Fellowship Note:`,
        personNote.trim() || 'Greetings! I would like to join this neighborhood cell fellowship.'
      ].join('\n');

      const cleanPhone = (selectedCellGroup.contact || '+254718016491').replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(formattedMessage)}`;
      setSubmittedWhatsAppUrl(whatsappUrl);
      setSubmitted(true);
      try {
        const a = document.createElement('a');
        a.href = whatsappUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch {
        // Fallback handled by modal render
      }
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="relative bg-[#122b44] text-[#ffffff] py-16 lg:py-24 overflow-hidden border-b border-[#c59331]/20">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffffff]/10 text-[#ffdea9] text-xs font-bold">
            <span className="material-symbols-outlined text-sm">diversity_3</span>
            <span>Discipleship & Community Life</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#ffffff] font-bold tracking-tight">
            Ministries & Fellowships
          </h1>
          <p className="text-base md:text-lg text-[#b1c8e8] max-w-2xl leading-relaxed">
            God has designed the Church as an interconnected family. Discover where your spiritual gifts, season of life, and passion intersect with kingdom mission at AIC Nuru Kitale.
          </p>
        </div>
      </section>

      {/* Main Ministries */}
      <section className="w-full max-w-[1240px] mx-auto px-4 md:px-8 py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#7d5800] font-bold">
            Parish Departments
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#00162c] font-bold">
            Active Ministry Fellowships
          </h2>
          <p className="text-sm text-[#43474d]">
            Join hands with fellow believers to serve, intercede, and grow together in discipleship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MINISTRIES_DATA.map((min) => (
            <div
              key={min.id}
              className="bg-[#ffffff] rounded-2xl overflow-hidden shadow-md border border-[#cadcf2] flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div>
                <div className="h-52 bg-[#00162c] relative overflow-hidden group">
                  <img
                    src={min.image}
                    alt={min.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00162c]/80 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#c59331] text-[#00162c] text-xs font-bold shadow">
                      {min.targetGroup}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#e4efff] text-[#7d5800] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">{min.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#00162c]">{min.name}</h3>
                      <p className="text-xs text-[#7d5800] font-semibold">{min.leader}</p>
                    </div>
                  </div>

                  <p className="text-xs text-[#43474d] leading-relaxed">
                    {min.description}
                  </p>

                  {/* Key Activities */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#00162c]">
                      Core Activities & Programs:
                    </span>
                    <ul className="text-xs text-[#43474d] space-y-1">
                      {min.keyActivities.map((act, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c59331] shrink-0"></span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-3">
                <div className="p-3 rounded-xl bg-[#f7f9ff] text-xs text-[#0b1d2d] flex items-center justify-between border border-[#cadcf2]/50">
                  <span className="font-medium">{min.meetingTime}</span>
                  <span className="font-bold text-[#00162c]">{min.venue}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenMinistryJoin(min.name)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#00162c] text-[#ffffff] hover:bg-[#122b44] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">person_add</span>
                  <span>Join this Ministry</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jumuiya Neighborhood Home Cells Section */}
      <section className="w-full bg-[#eef4ff] py-20 border-y border-[#cadcf2]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#7d5800] font-bold">
                Home Fellowships (Jumuiyas)
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#00162c] font-bold mt-1">
                Find Your Local Neighborhood Cell Group
              </h2>
              <p className="text-sm text-[#43474d]">
                Church happens in living rooms as much as in sanctuary pews. Our Thursday evening cells gather near where you reside in Kitale. Click any cell to message the leader on WhatsApp!
              </p>
            </div>
            <span className="px-4 py-2 rounded-xl bg-[#ffffff] text-[#00162c] text-xs font-bold border border-[#cadcf2] shrink-0 shadow-sm">
              Every Thursday 6:00 PM – 7:30 PM
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CELL_GROUPS_DATA.map((cell, idx) => (
              <div
                key={idx}
                className="bg-[#ffffff] p-6 rounded-2xl shadow-sm border border-[#cadcf2] space-y-4 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e4efff] text-[#7d5800] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-xl">home</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#00162c]">{cell.name}</h3>
                    <p className="text-xs text-[#7d5800] font-bold mt-0.5">{cell.neighborhood}</p>
                  </div>
                  <p className="text-xs text-[#43474d] leading-relaxed">
                    Meeting weekly for Bible study, fellowship tea, and communal prayer under {cell.leader}.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#cadcf2]/60 space-y-2">
                  <div className="text-[11px] text-[#43474d] flex items-center justify-between">
                    <span>Leader: <strong className="text-[#00162c]">{cell.leader}</strong></span>
                    <span className="font-mono text-[10px] text-[#2b8c67] font-bold">{cell.contact}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenCellJoin(cell)}
                    className="w-full py-2.5 px-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366] text-[#061324] hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-[#25D366]/30"
                  >
                    <svg className="w-4 h-4 fill-current shrink-0 text-[#25D366] group-hover:text-white" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.17c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.02 4.54-3.68 8.26-8.22 8.26zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z"/>
                    </svg>
                    <span>Message Cell Leader</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Ministry / Cell Modal */}
      {joinModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00162c]/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#ffffff] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-[#cadcf2]">
            <div className="p-5 bg-[#00162c] text-[#ffffff] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {selectedCellGroup && (
                  <span className="w-3 h-3 rounded-full bg-[#25D366] animate-pulse"></span>
                )}
                <div>
                  <span className="text-[10px] text-[#fec65f] uppercase tracking-wider font-bold">
                    {selectedCellGroup ? 'Jumuiya WhatsApp Messaging' : 'Community Discipleship'}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#ffffff] truncate">
                    {selectedCellGroup ? `Message: ${selectedCellGroup.name}` : `Join: ${targetName}`}
                  </h3>
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                className="w-8 h-8 rounded-full text-[#b1c8e8] hover:text-[#ffffff] hover:bg-[#ffffff]/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="p-6">
              {!submitted ? (
                <form onSubmit={handleSubmitJoin} className="space-y-4">
                  <p className="text-xs text-[#43474d]">
                    {selectedCellGroup
                      ? `Send a direct WhatsApp message to ${selectedCellGroup.leader} (${selectedCellGroup.neighborhood}) to join this neighborhood fellowship.`
                      : 'Fill in your details below. The ministry leadership team will get in touch with welcoming information and schedules.'}
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-[#00162c] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Caleb Kipkoech"
                      value={personName}
                      onChange={(e) => setPersonName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#cadcf2] text-sm text-[#00162c] focus:outline-none focus:ring-2 focus:ring-[#c59331]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#00162c] mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="07XX XXX XXX"
                      value={personPhone}
                      onChange={(e) => setPersonPhone(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#cadcf2] text-sm text-[#00162c] focus:outline-none focus:ring-2 focus:ring-[#c59331]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#00162c] mb-1">
                      {selectedCellGroup ? 'Your Message / Fellowship Note (Optional)' : 'Area of Residence in Kitale / Notes'}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={selectedCellGroup ? 'e.g. Confirming attendance for Thursday fellowship, asking a question, or sharing a greeting...' : 'e.g. Milimani, near Golf Club. Singing soprano / playing keyboard...'}
                      value={personNote}
                      onChange={(e) => setPersonNote(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-[#cadcf2] text-sm text-[#00162c] focus:outline-none focus:ring-2 focus:ring-[#c59331]"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      selectedCellGroup
                        ? 'bg-[#25D366] hover:bg-[#20ba59] text-white'
                        : 'bg-[#c59331] hover:bg-[#fec65f] text-[#00162c]'
                    }`}
                  >
                    {selectedCellGroup && (
                      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.17c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.02 4.54-3.68 8.26-8.22 8.26zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z"/>
                      </svg>
                    )}
                    <span>{selectedCellGroup ? 'Format & Open WhatsApp Message' : 'Submit Joining Interest'}</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center mx-auto shadow-lg">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.17c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.02 4.54-3.68 8.26-8.22 8.26zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#00162c]">
                      {selectedCellGroup ? `Karibu Sana, ${personName || 'Beloved'}!` : `Karibu Sana, ${personName}!` }
                    </h4>
                    <p className="text-xs text-[#43474d] mt-1.5 leading-relaxed max-w-sm mx-auto">
                      {selectedCellGroup
                        ? `Your WhatsApp message for ${selectedCellGroup.name} (Leader: ${selectedCellGroup.leader}) has been prepared.`
                        : `Your interest to join ${targetName} has been received by the fellowship coordinator. We will reach out to ${personPhone}.`}
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    {selectedCellGroup && submittedWhatsAppUrl && (
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all"
                      >
                        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.17c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c.02 4.54-3.68 8.26-8.22 8.26zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43s-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z"/>
                        </svg>
                        <span>Open in WhatsApp</span>
                      </a>
                    )}
                    <button
                      onClick={handleCloseModal}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#00162c] font-bold text-xs transition cursor-pointer"
                    >
                      Done / Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
