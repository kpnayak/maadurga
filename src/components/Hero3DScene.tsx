import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, Eye, Play, Pause, Maximize2, Minimize2, Film, HeartHandshake, Volume2, VolumeX } from 'lucide-react';
import { getHeroVideoBlobUrl } from '../utils/videoStorage';

interface Hero3DSceneProps {
  onExploreClick?: () => void;
  onDonateClick?: () => void;
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ onExploreClick, onDonateClick }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [videoSrc, setVideoSrc] = useState<string>('/durga-ocean.mp4');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [activeScene, setActiveScene] = useState<string>('emergence');
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(10);
  const [useCanvas, setUseCanvas] = useState<boolean>(false);

  const playPromiseRef = useRef<Promise<void> | null>(null);

  // Video scene bookmarks matching video timeline
  const SCENE_STAMPS = [
    { id: 'emergence', label: '1. Ocean Emergence', time: 0, icon: '🌊' },
    { id: 'lightning', label: '2. Lightning & Aura', time: 2.0, icon: '⚡' },
    { id: 'lotus', label: '3. Lotus Bloom', time: 4.0, icon: '🪷' },
    { id: 'face', label: '4. Divine Face', time: 6.5, icon: '✨' },
    { id: 'worship', label: '5. Beach Worship', time: 8.5, icon: '🙏' },
  ];

  // Check IndexedDB for custom video upload first
  useEffect(() => {
    async function loadCustomVideo() {
      const customUrl = await getHeroVideoBlobUrl();
      if (customUrl) {
        setVideoSrc(customUrl);
      }
    }
    loadCustomVideo();
  }, []);

  // Trigger autoplay on mount or when videoSrc changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.defaultMuted = true;
      const promise = videoRef.current.play();
      if (promise !== undefined) {
        playPromiseRef.current = promise;
        promise.then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          if (err.name !== 'AbortError') {
            console.info('Autoplay playback notice:', err);
          }
        });
      }
    }
  }, [videoSrc]);

  // Safe play helper
  const safePlay = async () => {
    if (!videoRef.current) return;
    try {
      videoRef.current.muted = isMuted;
      const p = videoRef.current.play();
      if (p !== undefined) {
        playPromiseRef.current = p;
        await p;
        setIsPlaying(true);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        console.info('Autoplay notice:', err);
      }
    }
  };

  // Safe pause helper
  const safePause = async () => {
    if (!videoRef.current) return;
    if (playPromiseRef.current) {
      try {
        await playPromiseRef.current;
      } catch {
        // Safe play promise handling
      }
    }
    videoRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      safePause();
    } else {
      safePlay();
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const jumpToTime = async (time: number, sceneId: string) => {
    setActiveScene(sceneId);
    if (videoRef.current) {
      if (playPromiseRef.current) {
        try {
          await playPromiseRef.current;
        } catch {
          // Ignore play rejection
        }
      }
      videoRef.current.currentTime = time;
      if (!isPlaying) {
        safePlay();
      }
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(console.warn);
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(console.warn);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 10);
    }
  };

  // --- ANIMATED CANVAS VIDEO RENDERER (Renders high-fidelity ocean appearance video when needed) ---
  useEffect(() => {
    if (!useCanvas) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let startTime = Date.now();

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Particles for glowing water mist and golden lotus petals
    const petals = Array.from({ length: 45 }, () => ({
      x: Math.random() * 1000,
      y: Math.random() * 600,
      size: 4 + Math.random() * 8,
      speedY: -0.3 - Math.random() * 0.8,
      alpha: 0.4 + Math.random() * 0.5
    }));

    const renderCanvas = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const w = canvas.width;
      const h = canvas.height;

      // 1. Background Sky & Ocean Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#0a030d');
      skyGrad.addColorStop(0.4, '#1a0518');
      skyGrad.addColorStop(0.7, '#07162c');
      skyGrad.addColorStop(1, '#020813');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Animated Ocean Waves
      ctx.fillStyle = '#0a2342';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.6);
      for (let x = 0; x <= w; x += 15) {
        const waveY = Math.sin(x * 0.01 + elapsed * 2) * 18 + Math.cos(x * 0.02 + elapsed * 1.5) * 12 + h * 0.65;
        ctx.lineTo(x, waveY);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Foreground Ocean Wave Layer with Foam
      ctx.fillStyle = 'rgba(10, 45, 85, 0.85)';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.68);
      for (let x = 0; x <= w; x += 10) {
        const waveY = Math.cos(x * 0.012 + elapsed * 2.5) * 22 + Math.sin(x * 0.02 + elapsed * 1.8) * 10 + h * 0.72;
        ctx.lineTo(x, waveY);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Wave Foam Highlights
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.4)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // 3. Lightning Flash (Periodic)
      if (Math.sin(elapsed * 1.2) > 0.92) {
        ctx.fillStyle = 'rgba(255, 248, 220, 0.15)';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255, 235, 150, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.8, 0);
        ctx.lineTo(w * 0.75, h * 0.25);
        ctx.lineTo(w * 0.78, h * 0.3);
        ctx.lineTo(w * 0.72, h * 0.55);
        ctx.stroke();
      }

      // 4. Divine Aura Sun Rays behind Goddess
      const centerX = w * 0.5;
      const centerY = h * 0.42;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(elapsed * 0.15);
      const numRays = 18;
      for (let i = 0; i < numRays; i++) {
        const angle = (i * Math.PI * 2) / numRays;
        ctx.rotate(angle);
        const rayGrad = ctx.createLinearGradient(0, 0, 0, h * 0.5);
        rayGrad.addColorStop(0, 'rgba(212, 175, 55, 0.4)');
        rayGrad.addColorStop(0.5, 'rgba(255, 193, 7, 0.15)');
        rayGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(-15, 0);
        ctx.lineTo(15, 0);
        ctx.lineTo(40, h * 0.45);
        ctx.lineTo(-40, h * 0.45);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Golden Halo Disc
      const haloGrad = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 180);
      haloGrad.addColorStop(0, 'rgba(255, 223, 0, 0.85)');
      haloGrad.addColorStop(0.4, 'rgba(212, 175, 55, 0.45)');
      haloGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 180, 0, Math.PI * 2);
      ctx.fill();

      // 5. Goddess Durga Silhouette & Form
      const floatY = Math.sin(elapsed * 1.8) * 12;

      // Lion Body Base
      ctx.fillStyle = '#D4AF37';
      ctx.beginPath();
      ctx.ellipse(centerX - 35, centerY + 110 + floatY, 80, 45, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Lion Head
      ctx.fillStyle = '#b38600';
      ctx.beginPath();
      ctx.arc(centerX - 95, centerY + 85 + floatY, 48, 0, Math.PI * 2);
      ctx.fill();

      // Goddess Saree Base
      ctx.fillStyle = '#800020';
      ctx.beginPath();
      ctx.moveTo(centerX - 40, centerY + 100 + floatY);
      ctx.lineTo(centerX + 40, centerY + 100 + floatY);
      ctx.lineTo(centerX + 20, centerY + 20 + floatY);
      ctx.lineTo(centerX - 20, centerY + 20 + floatY);
      ctx.closePath();
      ctx.fill();

      // Goddess Crown (Mukut)
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.moveTo(centerX - 30, centerY - 25 + floatY);
      ctx.lineTo(centerX, centerY - 80 + floatY);
      ctx.lineTo(centerX + 30, centerY - 25 + floatY);
      ctx.closePath();
      ctx.fill();

      // Third Eye
      ctx.fillStyle = '#FF0000';
      ctx.beginPath();
      ctx.arc(centerX, centerY - 20 + floatY, 6, 0, Math.PI * 2);
      ctx.fill();

      // 10 Divine Arms & Weapon Beams
      const numArms = 10;
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 5;
      for (let a = 0; a < numArms; a++) {
        const side = a % 2 === 0 ? 1 : -1;
        const armIndex = Math.floor(a / 2);
        const armAngle = (armIndex * 0.28 + 0.2) * side;

        const startX = centerX + side * 15;
        const startY = centerY + 10 + floatY;
        const endX = startX + Math.cos(armAngle) * side * 75;
        const endY = startY - Math.sin(armAngle) * 55 + Math.sin(elapsed * 2.5 + a) * 8;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Weapon Tip Glow
        ctx.fillStyle = '#FFF8DC';
        ctx.beginPath();
        ctx.arc(endX, endY, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Blooming Golden Lotus Flowers on Ocean Surface
      const lotusPositions = [
        { x: w * 0.15, y: h * 0.75 },
        { x: w * 0.28, y: h * 0.82 },
        { x: w * 0.42, y: h * 0.78 },
        { x: w * 0.58, y: h * 0.81 },
        { x: w * 0.72, y: h * 0.76 },
        { x: w * 0.85, y: h * 0.84 },
      ];

      lotusPositions.forEach((lotus, idx) => {
        const lotusFloat = Math.sin(elapsed * 2 + idx) * 6;
        ctx.fillStyle = '#ff4081';
        ctx.beginPath();
        ctx.arc(lotus.x, lotus.y + lotusFloat, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(lotus.x, lotus.y + lotusFloat, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      // 7. Floating Petals
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += Math.sin(elapsed + p.size) * 0.5;
        if (p.y < -20) p.y = h + 20;

        ctx.fillStyle = `rgba(255, 215, 0, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(renderCanvas);
    };

    renderCanvas();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [useCanvas]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[88vh] min-h-[640px] bg-[#0c040d] overflow-hidden text-[#f5f2ed] flex flex-col justify-between select-none"
    >
      {/* 1. REALTIME AUTOPLAY VIDEO BACKDROP */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#0c040d]">
        {!useCanvas ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onError={(e) => {
              console.warn('Primary video failed to load, trying fallback:', e);
              if (videoSrc !== '/durga-ocean.mp4') {
                setVideoSrc('/durga-ocean.mp4');
              } else {
                setUseCanvas(true);
              }
            }}
            className="w-full h-full object-cover filter brightness-95 contrast-110 saturate-125 transition-all duration-700 pointer-events-auto cursor-pointer"
            onClick={togglePlayPause}
            poster="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=1600"
          >
            <source src={videoSrc} type="video/mp4" />
            <source src="/durga-ocean.mp4" type="video/mp4" />
            <source src="https://vjs.zencdn.net/v/oceans.mp4" type="video/mp4" />
          </video>
        ) : (
          /* Animated Ocean Video Canvas Renderer */
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover pointer-events-auto cursor-pointer"
            onClick={togglePlayPause}
          />
        )}

        {/* Cinematic Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c040d] via-[#0c040d]/20 to-[#0c040d]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#0c040d]/80 pointer-events-none" />
      </div>

      {/* Top Traditional Gold Accent Border */}
      <div className="relative z-20 w-full h-2 bg-gradient-to-r from-[#D4AF37] via-rose-700 to-[#D4AF37] shadow-lg shadow-[#D4AF37]/40" />

      {/* Header Badge */}
      <div className="relative z-20 pt-6 px-4 text-center flex flex-col items-center justify-center gap-2">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#D4AF37] text-xs md:text-sm font-bold tracking-widest uppercase backdrop-blur-md shadow-2xl shadow-[#D4AF37]/20 animate-pulse">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>PUNDAL DURGA PUJA 2026 • SACRED OCEAN APPEARANCE VIDEO</span>
        </div>
      </div>

      {/* Central Hero Headline & CTAs */}
      <div className="relative z-20 max-w-4xl mx-auto text-center px-4 md:px-8 py-6 my-auto pointer-events-none">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#f5f2ed] via-[#D4AF37] to-amber-300 drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)] font-serif mb-4 leading-tight">
          Shubho Sarodiya
        </h1>
        <p className="text-[#f5f2ed] text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto drop-shadow-2xl mb-8 leading-relaxed font-sans">
          Witness Goddess Durga rising from the sacred ocean of devotion. Welcoming the Divine Mother with grand village traditions in Pundal.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#1a0505] font-bold text-base shadow-2xl shadow-[#D4AF37]/40 hover:shadow-[#D4AF37]/60 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Eye className="w-5 h-5 text-[#1a0505] group-hover:scale-110 transition-transform" />
            <span>Explore Photo Archive</span>
          </button>

          <button
            onClick={onDonateClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#1a0505]/90 border border-[#D4AF37]/60 hover:bg-[#2a0f0f] text-[#f5f2ed] font-semibold text-base shadow-2xl hover:border-[#D4AF37] transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <HeartHandshake className="w-5 h-5 text-[#D4AF37]" />
            <span>Contribute / Mandap Donation</span>
          </button>
        </div>
      </div>

      {/* BOTTOM VIDEO CONTROLS BAR */}
      <div className="relative z-20 w-full bg-[#0c040d]/90 backdrop-blur-md border-t border-[#D4AF37]/30 py-3 px-4 md:px-8 flex flex-col gap-3">
        
        {/* Progress Scrubber Bar */}
        {!useCanvas && (
          <div 
            className="w-full bg-[#2a1a1a] h-1.5 rounded-full overflow-hidden cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const pct = clickX / rect.width;
              if (videoRef.current) {
                videoRef.current.currentTime = pct * duration;
              }
            }}
          >
            <div 
              className="bg-gradient-to-r from-[#D4AF37] to-amber-400 h-full transition-all duration-150"
              style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
            />
          </div>
        )}

        {/* Video Control Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#f5f2ed]/80">
          
          {/* Play/Pause & Sound Indicator */}
          <div className="flex items-center gap-2 font-sans">
            <button
              onClick={togglePlayPause}
              className="p-2 rounded-lg bg-[#2a1515] border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-[#3a1d1d] transition-colors cursor-pointer flex items-center gap-2 font-semibold"
              title={isPlaying ? "Pause Video" : "Play Video"}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 text-[#D4AF37]" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-[#D4AF37]" />
                  <span className="hidden sm:inline">Play</span>
                </>
              )}
            </button>

            <button
              onClick={toggleMute}
              className="px-3 py-2 rounded-lg bg-[#1a0808] border border-[#D4AF37]/50 hover:border-[#D4AF37] text-amber-300 hover:text-[#D4AF37] text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
              title={isMuted ? "Unmute Sound" : "Mute Sound"}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Unmute Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Sound Active</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Scene Jump Bookmarks */}
          <div className="hidden lg:flex items-center gap-1.5 bg-[#1a0808]/80 p-1 rounded-xl border border-[#D4AF37]/20">
            {SCENE_STAMPS.map((scene) => (
              <button
                key={scene.id}
                onClick={() => jumpToTime(scene.time, scene.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                  activeScene === scene.id 
                    ? 'bg-[#D4AF37] text-[#1a0505] shadow-lg shadow-[#D4AF37]/30' 
                    : 'text-[#f5f2ed]/70 hover:text-[#D4AF37] hover:bg-[#2a1a1a]'
                }`}
              >
                <span>{scene.icon}</span>
                <span>{scene.label}</span>
              </button>
            ))}
          </div>

          {/* Fullscreen Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-lg bg-[#2a1515] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#D4AF37] hover:bg-[#3a1d1d] transition-colors cursor-pointer"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
