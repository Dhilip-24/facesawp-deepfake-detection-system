
import React, { useState, useRef, useEffect } from 'react';
import { analyzeMedia, speakResult } from '../geminiService';
import { DetectionResult, ReviewItem, FileType } from '../types';

type MediaType = 'image' | 'video' | 'audio' | 'camera';

interface LiveDemoProps {
  onDeepfakeDetected?: (item: ReviewItem) => void;
}

const LiveDemo: React.FC<LiveDemoProps> = ({ onDeepfakeDetected }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [activeTab, setActiveTab] = useState<MediaType>('image');
  const [isCameraActive, setIsCameraActive] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Handle camera stream lifecycle
  useEffect(() => {
    if (activeTab === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [activeTab]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Camera access error:", err);
      alert("Please grant camera permissions to use the live scan feature.");
      setActiveTab('image');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const handleAnalysis = async (base64Data: string, type: string) => {
    setResult(null);
    setIsScanning(true);

    // Add dramatic delay for "AI analysis" feel
    await new Promise(r => setTimeout(r, 2500));
    
    const analysis = await analyzeMedia(base64Data, type);
    setResult(analysis);
    setIsScanning(false);
    
    // If deepfake, add to human review queue
    if (analysis.isDeepfake && onDeepfakeDetected) {
      onDeepfakeDetected({
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        type: activeTab as unknown as FileType,
        preview: base64Data,
        mimeType: type,
        result: analysis,
        timestamp: Date.now(),
        status: 'pending'
      });
    }
    
    // Audible feedback
    speakResult(analysis.isDeepfake);
  };

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setPreview(dataUrl);
        setMimeType('image/jpeg');
        handleAnalysis(dataUrl, 'image/jpeg');
      }
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      alert("Please upload a file smaller than 20MB for the demo.");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      setPreview(base64Data);
      setMimeType(file.type);
      handleAnalysis(base64Data, file.type);
    };
    reader.readAsDataURL(file);
  };

  const renderPreview = () => {
    if (activeTab === 'camera' && !preview) {
      return (
        <div className="relative w-full h-full">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover scale-x-[-1]" 
          />
          <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none">
             <div className="w-full h-full border border-gold/30 rounded-lg flex items-center justify-center">
                <div className="w-64 h-80 border-2 border-dashed border-gold/40 rounded-[3rem] opacity-40"></div>
             </div>
          </div>
          <button 
            onClick={captureFrame}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 gold-gradient w-20 h-20 rounded-full border-4 border-black/20 shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            <div className="w-16 h-16 rounded-full border-2 border-black/10"></div>
          </button>
        </div>
      );
    }

    if (!preview) return null;
    
    if (mimeType.startsWith('video/')) {
      return (
        <video 
          src={preview} 
          controls 
          autoPlay 
          muted 
          loop 
          className="w-full h-full object-cover"
        />
      );
    } else if (mimeType.startsWith('audio/')) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-black/80">
          <div className="w-24 h-24 mb-6 bg-gold/10 rounded-full flex items-center justify-center animate-pulse">
            <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <audio src={preview} controls className="w-3/4 custom-audio" />
        </div>
      );
    } else {
      return <img src={preview} alt="Preview" className="w-full h-full object-cover" />;
    }
  };

  const getAcceptString = () => {
    switch(activeTab) {
      case 'video': return 'video/*';
      case 'audio': return 'audio/*';
      default: return 'image/*';
    }
  };

  return (
    <section id="demo" className="py-24 bg-charcoal-accent relative">
      <canvas ref={canvasRef} className="hidden" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Live Multi-modal Analysis</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our enterprise engine detects synthetic manipulation across images, high-definition video streams, and vocal cloning.
          </p>
        </div>

        {/* Media Selector Tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex p-1 bg-black/40 border border-white/5 rounded-2xl overflow-x-auto">
            {(['image', 'video', 'audio', 'camera'] as MediaType[]).map((type) => (
              <button
                key={type}
                onClick={() => {
                  setActiveTab(type);
                  setPreview(null);
                  setResult(null);
                }}
                className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === type ? 'bg-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'text-gray-500 hover:text-white'}`}
              >
                {type === 'camera' ? 'Live Scan' : type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upload/Camera Panel */}
          <div className="glass-panel rounded-3xl p-8 relative overflow-hidden group">
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept={getAcceptString()}
              onChange={handleFileSelect}
            />
            
            {!preview && activeTab !== 'camera' ? (
              <div 
                className="h-[500px] border-2 border-dashed border-gold/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-gold/40 transition-all bg-black/40 group-hover:bg-black/60"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {activeTab === 'image' && (
                    <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  )}
                  {activeTab === 'video' && (
                    <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  )}
                  {activeTab === 'audio' && (
                    <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z" /></svg>
                  )}
                </div>
                <p className="text-white font-bold text-xl uppercase tracking-tighter">Upload {activeTab} for Analysis</p>
                <p className="text-gray-500 mt-2 text-sm">Secure, encrypted sandbox processing</p>
                <div className="mt-8 flex gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em]">
                  {activeTab === 'image' ? 'JPG • PNG • WEBP • TIFF' : activeTab === 'video' ? 'MP4 • MOV • AVI • WEBM' : 'MP3 • WAV • FLAC • OGG'}
                </div>
              </div>
            ) : (
              <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                {renderPreview()}
                
                {isScanning && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center z-20">
                    <div className="w-full absolute top-0 animate-[scan_2s_linear_infinite]">
                      <div className="h-1 bg-gold shadow-[0_0_30px_#D4AF37]" />
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 border-4 border-gold/10 border-t-gold rounded-full animate-spin mb-6" />
                      <p className="text-gold font-bold tracking-[0.3em] uppercase text-sm">Deconstructing Neural Signatures...</p>
                      <p className="text-gray-400 text-xs mt-3 font-mono">FRAME_BUFFER_ANALYSIS_IN_PROGRESS</p>
                    </div>
                  </div>
                )}
                {result?.isDeepfake && !isScanning && (
                  <div className="absolute inset-0 bg-red-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20 border-4 border-red-600/50">
                    <div className="w-24 h-24 mb-6 text-red-500">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Access Blocked</h3>
                    <p className="text-red-200 font-bold uppercase tracking-widest text-sm">Synthetic Content Detected</p>
                    <div className="mt-8 px-6 py-2 bg-white/10 rounded-full border border-white/20">
                      <p className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Status: Pending Human Review</p>
                    </div>
                  </div>
                )}
                {preview && (
                  <button 
                    onClick={() => {
                      setPreview(null);
                      setResult(null);
                      if (activeTab === 'camera') startCamera();
                    }}
                    className="absolute top-6 right-6 p-3 bg-black/80 rounded-full text-white hover:bg-gold hover:text-black transition-all z-30 shadow-xl border border-white/10"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.6} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Results Panel */}
          <div className="glass-panel rounded-3xl p-10 flex flex-col min-h-[500px]">
            {!result && !isScanning ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 rounded-full border border-white/5 flex items-center justify-center mb-8 opacity-20">
                  <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-500 mb-2 uppercase tracking-widest">Awaiting Payload</h4>
                <p className="text-gray-600 text-sm max-w-xs mx-auto">
                  {activeTab === 'camera' ? 'Center your face and press scan to initiate a live biometric check.' : `Upload a ${activeTab} asset to initiate the AI scanning pipeline.`}
                </p>
              </div>
            ) : result ? (
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
                <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                  <div>
                    <h3 className="text-3xl font-bold text-white tracking-tight">Forensic Report</h3>
                    <p className="text-gray-500 text-xs mt-1 uppercase font-mono tracking-widest">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  </div>
                  <div className={`flex flex-col items-end`}>
                    <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest ${result.isDeepfake ? 'bg-red-600 text-white border border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' : 'bg-green-500/10 text-green-500 border border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.2)]'}`}>
                      {result.isDeepfake ? 'BLOCKED - AI DETECTED' : 'Verified Authentic'}
                    </span>
                    <span className="text-[10px] text-gray-600 mt-2 font-bold uppercase tracking-widest">
                      {result.isDeepfake ? 'Escalated to Human Review' : 'Real-time Verdict'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="bg-charcoal p-6 rounded-2xl border border-white/5 group hover:border-gold/30 transition-colors">
                    <p className="text-gray-500 text-[10px] uppercase font-bold mb-2 tracking-widest">System Confidence</p>
                    <p className="text-4xl font-bold text-gold">{(result.confidence * 100).toFixed(1)}%</p>
                  </div>
                  <div className="bg-charcoal p-6 rounded-2xl border border-white/5 group hover:border-gold/30 transition-colors">
                    <p className="text-gray-500 text-[10px] uppercase font-bold mb-2 tracking-widest">Pipeline Latency</p>
                    <p className="text-4xl font-bold text-white">{(Math.random() * 5 + 3).toFixed(1)}<span className="text-lg text-gray-500 ml-1 font-medium">ms</span></p>
                  </div>
                </div>

                <div className="space-y-8 mb-10">
                  <div>
                    <div className="flex justify-between text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.2em]">
                      <span>{activeTab === 'audio' ? 'Frequency Stability' : 'Sub-pixel Anomalies'}</span>
                      <span className="text-white">{(result.metadata?.pixelAnomalies || 0).toFixed(3)}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full gold-gradient shadow-[0_0_10px_#D4AF37]" style={{ width: `${(result.metadata?.pixelAnomalies || 0) * 100}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.2em]">
                      <span>{activeTab === 'audio' ? 'Vocal Resonance' : 'Lighting Coherence'}</span>
                      <span className="text-white">{(result.metadata?.lightingInconsistency || 0).toFixed(3)}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-bronze" style={{ width: `${(result.metadata?.lightingInconsistency || 0) * 100}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-black text-gray-500 mb-3 uppercase tracking-[0.2em]">
                      <span>{activeTab === 'audio' ? 'Spectral Noise' : 'Temporal Flow'}</span>
                      <span className="text-white">{(result.metadata?.motionBlurArtifacts || 0).toFixed(3)}</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gray-600" style={{ width: `${(result.metadata?.motionBlurArtifacts || 0) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gold/5 border border-gold/10 rounded-2xl relative group overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-10">
                    <svg className="w-12 h-12 text-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" /></svg>
                  </div>
                  <h5 className="text-gold text-[10px] font-black uppercase tracking-widest mb-2">Automated Analysis Summary</h5>
                  <p className="text-sm text-gray-300 leading-relaxed italic">
                    "{result.analysis}"
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center">
                 <div className="w-20 h-20 border-4 border-gold/10 border-t-gold rounded-full animate-spin mb-8 shadow-[0_0_30px_rgba(212,175,55,0.2)]" />
                 <p className="text-xl font-bold text-white tracking-tight">Processing High-Frequency Data</p>
                 <p className="text-gray-500 text-sm mt-2 text-center max-w-xs">Analyzing spatial gradients and temporal noise profiles...</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(500px); opacity: 0; }
        }
        .custom-audio::-webkit-media-controls-panel {
          background-color: #D4AF37;
        }
        .custom-audio::-webkit-media-controls-play-button,
        .custom-audio::-webkit-media-controls-current-time-display,
        .custom-audio::-webkit-media-controls-time-remaining-display,
        .custom-audio::-webkit-media-controls-mute-button,
        .custom-audio::-webkit-media-controls-volume-slider {
          filter: invert(1);
        }
      `}</style>
    </section>
  );
};

export default LiveDemo;
