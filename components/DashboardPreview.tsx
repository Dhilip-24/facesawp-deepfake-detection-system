
import React, { useState } from 'react';
import { ReviewItem, FileType } from '../types';

interface DashboardPreviewProps {
  queue: ReviewItem[];
  onUpdateStatus: (id: string, status: 'approved' | 'rejected') => void;
}

const DashboardPreview: React.FC<DashboardPreviewProps> = ({ queue, onUpdateStatus }) => {
  const [selectedItem, setSelectedItem] = useState<ReviewItem | null>(null);

  const pendingCount = queue.filter(i => i.status === 'pending').length;
  const rejectionRate = queue.length > 0 
    ? (queue.filter(i => i.status === 'rejected').length / queue.length * 100).toFixed(1) 
    : "0.0";

  return (
    <section className="py-24 overflow-hidden bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 italic font-serif">Human-in-the-Loop Dashboard</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Seamlessly bridge automated detection with manual oversight for edge cases and high-stakes verification.
          </p>
        </div>

        <div className="relative">
          {/* Dashboard Frame */}
          <div className="glass-panel rounded-3xl p-4 shadow-[0_0_100px_rgba(212,175,55,0.05)] border-white/5">
            <div className="bg-[#121212] rounded-2xl overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="h-16 border-b border-white/5 flex items-center justify-between px-6">
                <div className="flex items-center space-x-6">
                  <span className="text-gold font-bold text-sm border-b-2 border-gold pb-4 mt-4">Review Queue</span>
                  <span className="text-gray-500 text-sm cursor-not-allowed">Analytics</span>
                  <span className="text-gray-500 text-sm cursor-not-allowed">Users</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-red-500/10 rounded-full border border-red-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-[10px] text-red-500 font-bold uppercase">{pendingCount} Pending</span>
                  </div>
                </div>
              </div>

              <div className="flex h-[700px]">
                {/* Sidebar - Queue List */}
                <div className="w-80 border-r border-white/5 flex flex-col">
                  <div className="p-4 border-b border-white/5 bg-black/20">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Incoming Threats</p>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {queue.length === 0 ? (
                      <div className="p-8 text-center opacity-30">
                        <p className="text-xs text-gray-500 italic">Queue is currently empty</p>
                      </div>
                    ) : (
                      queue.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedItem(item)}
                          className={`w-full p-4 border-b border-white/5 text-left transition-all hover:bg-white/5 ${selectedItem?.id === item.id ? 'bg-gold/5 border-l-4 border-l-gold' : ''}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-mono text-gray-500">{item.id}</span>
                            <span className={`text-[8px] px-2 py-0.5 rounded uppercase font-bold ${
                              item.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                              item.status === 'approved' ? 'bg-green-500/10 text-green-500' :
                              'bg-red-500/10 text-red-500'
                            }`}>
                              {item.status}
                            </span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded bg-black/40 overflow-hidden border border-white/10">
                              {item.mimeType.startsWith('audio/') ? (
                                <div className="w-full h-full flex items-center justify-center text-gold">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" strokeWidth="2"/></svg>
                                </div>
                              ) : (
                                <img src={item.preview} className="w-full h-full object-cover" alt="" />
                              )}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white uppercase tracking-tight">{item.type} Analysis</p>
                              <p className="text-[10px] text-gray-500">{new Date(item.timestamp).toLocaleTimeString()}</p>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>

                {/* Main Content - Analysis View */}
                <div className="flex-1 flex flex-col bg-black/20">
                  {selectedItem ? (
                    <div className="flex-1 flex flex-col overflow-hidden">
                      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/40">
                        <div>
                          <h3 className="text-xl font-bold text-white tracking-tight">Forensic Deep-Dive</h3>
                          <p className="text-xs text-gray-500 mt-1">Analyzing {selectedItem.mimeType} for neural artifacts</p>
                        </div>
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => onUpdateStatus(selectedItem.id, 'approved')}
                            className="px-4 py-2 bg-green-600/10 text-green-500 border border-green-500/30 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all"
                          >
                            Approve (False Positive)
                          </button>
                          <button 
                            onClick={() => onUpdateStatus(selectedItem.id, 'rejected')}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                          >
                            Confirm Block
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 overflow-y-auto p-8 grid grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative group">
                            {selectedItem.mimeType.startsWith('video/') ? (
                              <video src={selectedItem.preview} controls className="w-full h-full" />
                            ) : selectedItem.mimeType.startsWith('audio/') ? (
                              <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900">
                                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-4">
                                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" strokeWidth="2"/></svg>
                                </div>
                                <audio src={selectedItem.preview} controls className="w-2/3" />
                              </div>
                            ) : (
                              <img src={selectedItem.preview} className="w-full h-full object-contain" alt="" />
                            )}
                            <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-[8px] font-bold text-white uppercase tracking-widest">
                              Source Asset
                            </div>
                          </div>

                          <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                            <h4 className="text-[10px] font-black text-gold uppercase tracking-[0.2em] mb-4">Automated Analysis Result</h4>
                            <p className="text-sm text-gray-300 leading-relaxed italic">
                              "{selectedItem.result.analysis}"
                            </p>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                              <p className="text-[8px] font-bold text-gray-500 uppercase mb-1">Confidence</p>
                              <p className="text-2xl font-bold text-white">{(selectedItem.result.confidence * 100).toFixed(1)}%</p>
                            </div>
                            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                              <p className="text-[8px] font-bold text-gray-500 uppercase mb-1">Status</p>
                              <p className={`text-2xl font-bold uppercase ${selectedItem.status === 'pending' ? 'text-yellow-500' : selectedItem.status === 'approved' ? 'text-green-500' : 'text-red-500'}`}>
                                {selectedItem.status}
                              </p>
                            </div>
                          </div>

                          <div className="bg-black/40 p-6 rounded-2xl border border-white/5 space-y-6">
                            <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Neural Fingerprints</h4>
                            
                            <div>
                              <div className="flex justify-between text-[8px] font-bold text-gray-400 mb-2 uppercase">
                                <span>Sub-pixel Variance</span>
                                <span>{(selectedItem.result.metadata?.pixelAnomalies || 0).toFixed(4)}</span>
                              </div>
                              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gold" style={{ width: `${(selectedItem.result.metadata?.pixelAnomalies || 0) * 100}%` }}></div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-[8px] font-bold text-gray-400 mb-2 uppercase">
                                <span>Lighting Incoherence</span>
                                <span>{(selectedItem.result.metadata?.lightingInconsistency || 0).toFixed(4)}</span>
                              </div>
                              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-bronze" style={{ width: `${(selectedItem.result.metadata?.lightingInconsistency || 0) * 100}%` }}></div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-[8px] font-bold text-gray-400 mb-2 uppercase">
                                <span>Temporal Jitter</span>
                                <span>{(selectedItem.result.metadata?.motionBlurArtifacts || 0).toFixed(4)}</span>
                              </div>
                              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-red-500" style={{ width: `${(selectedItem.result.metadata?.motionBlurArtifacts || 0) * 100}%` }}></div>
                              </div>
                            </div>
                          </div>

                          <div className="p-6 bg-gold/5 border border-dashed border-gold/20 rounded-2xl">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Human Reviewer Notes</h4>
                            <textarea 
                              className="w-full bg-transparent border-none text-sm text-gray-300 focus:ring-0 resize-none h-24 placeholder:text-gray-700"
                              placeholder="Enter forensic observations here..."
                            ></textarea>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                      <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-8 opacity-20">
                        <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-600 uppercase tracking-tighter">Select an item to analyze</h4>
                      <p className="text-gray-700 text-sm max-w-xs mt-2">The review queue contains assets flagged by the AI engine as high-probability deepfakes.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Overlay */}
          <div className="absolute -top-10 -right-10 glass-panel p-6 rounded-2xl hidden lg:block shadow-2xl">
             <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${pendingCount > 0 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                <span className="text-white text-sm font-bold">Queue Status: {pendingCount > 0 ? 'Action Required' : 'Nominal'}</span>
             </div>
          </div>
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.4);
        }
      `}</style>
    </section>
  );
};

export default DashboardPreview;
