import React, { useState, useMemo } from 'react';
import { PhotoItem } from '../types';
import { Folder, FolderOpen, Image as ImageIcon, X, ChevronLeft, ChevronRight, Calendar, Sparkles, ZoomIn } from 'lucide-react';

interface MemoriesGalleryProps {
  photos: PhotoItem[];
}

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({ photos }) => {
  // Group photos by year
  const photosByYear = useMemo(() => {
    const map: Record<string, PhotoItem[]> = {};
    photos.forEach((photo) => {
      const year = photo.year.trim();
      if (!map[year]) {
        map[year] = [];
      }
      map[year].push(photo);
    });

    // Sort photos within each year by order or date
    Object.keys(map).forEach((yr) => {
      map[yr].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    });

    return map;
  }, [photos]);

  // Sorted list of available years (most recent first)
  const sortedYears = useMemo(() => {
    return Object.keys(photosByYear).sort((a, b) => Number(b) - Number(a));
  }, [photosByYear]);

  // Selected year tab (default to most recent year)
  const [selectedYear, setSelectedYear] = useState<string>(() => sortedYears[0] || '2025');

  // Lightbox state
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const currentYearPhotos = photosByYear[selectedYear] || [];

  const handleNextLightbox = () => {
    if (activeLightboxIndex !== null && activeLightboxIndex < currentYearPhotos.length - 1) {
      setActiveLightboxIndex(activeLightboxIndex + 1);
    }
  };

  const handlePrevLightbox = () => {
    if (activeLightboxIndex !== null && activeLightboxIndex > 0) {
      setActiveLightboxIndex(activeLightboxIndex - 1);
    }
  };

  return (
    <section id="memories" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold tracking-widest uppercase mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>PUJA MEMORIES & ARCHIVES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f5f2ed] font-serif tracking-wide mb-4">
          Yearly Photo Archives
        </h2>
        <p className="text-[#f5f2ed]/80 text-base sm:text-lg leading-relaxed">
          Explore golden moments, divine idols, dhak performances, and village festivities preserved through the years.
        </p>
      </div>

      {/* Year Folder Cards (Tabs) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
        {sortedYears.map((year) => {
          const isSelected = selectedYear === year;
          const count = photosByYear[year]?.length || 0;
          const coverPhoto = photosByYear[year]?.[0]?.thumbnailUrl || photosByYear[year]?.[0]?.imageUrl;

          return (
            <button
              key={year}
              onClick={() => {
                setSelectedYear(year);
                setActiveLightboxIndex(null);
              }}
              className={`group relative text-left p-4 rounded-2xl border transition-all duration-300 overflow-hidden backdrop-blur-md ${
                isSelected
                  ? 'bg-gradient-to-b from-[#D4AF37]/25 to-[#4a0404]/60 border-[#D4AF37] shadow-xl shadow-[#D4AF37]/15 scale-[1.02]'
                  : 'bg-[#2a1a1a]/60 border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:bg-[#2a1a1a]/90'
              }`}
            >
              {/* Folder Header Icon */}
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-[#D4AF37] text-[#1a0505]' : 'bg-[#1a0505] text-[#D4AF37] border border-[#D4AF37]/30'}`}>
                  {isSelected ? <FolderOpen className="w-6 h-6" /> : <Folder className="w-6 h-6" />}
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${isSelected ? 'bg-[#D4AF37]/30 text-[#f5f2ed] border border-[#D4AF37]/40' : 'bg-[#1a0505]/80 text-[#D4AF37]'}`}>
                  {count} {count === 1 ? 'Photo' : 'Photos'}
                </span>
              </div>

              {/* Year Label */}
              <h3 className={`text-xl font-extrabold font-serif mb-1 ${isSelected ? 'text-[#D4AF37]' : 'text-[#f5f2ed] group-hover:text-[#D4AF37]'}`}>
                {year} Celebration
              </h3>

              <p className="text-xs text-[#f5f2ed]/60 font-sans">
                {isSelected ? 'Currently Viewing' : 'Click to open archive'}
              </p>

              {/* Subtle Cover Image Backdrop */}
              {coverPhoto && (
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center transition-opacity group-hover:opacity-20"
                  style={{ backgroundImage: `url(${coverPhoto})` }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Year Header Indicator */}
      <div className="flex items-center justify-between bg-[#2a1a1a]/80 p-4 rounded-2xl border border-[#D4AF37]/30 mb-8 backdrop-blur-md shadow-lg">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="text-xl font-bold font-serif text-[#f5f2ed]">
            Showing <span className="text-[#D4AF37]">{selectedYear}</span> Photo Gallery
          </h3>
        </div>
        <span className="text-sm text-[#f5f2ed]/70 font-medium hidden sm:inline font-sans">
          Click any photo for full-screen lightbox view
        </span>
      </div>

      {/* Photos Grid */}
      {currentYearPhotos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentYearPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#2a1a1a]/80 border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/15 flex flex-col backdrop-blur-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a0505]">
                <img
                  src={photo.thumbnailUrl || photo.imageUrl}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0505]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-3 rounded-full bg-[#D4AF37] text-[#1a0505] shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Caption Card Footer */}
              <div className="p-4 bg-[#2a1a1a]/95 flex-1 flex flex-col justify-between border-t border-[#D4AF37]/15">
                <p className="text-sm font-medium text-[#f5f2ed] leading-snug line-clamp-2">
                  {photo.caption}
                </p>
                <div className="mt-3 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#f5f2ed]/60">
                  <span>Year {photo.year}</span>
                  <span className="text-[#D4AF37] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    View Photo
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#2a1a1a]/40 rounded-3xl border border-dashed border-[#D4AF37]/30">
          <ImageIcon className="w-12 h-12 text-[#D4AF37]/50 mx-auto mb-3" />
          <h4 className="text-lg font-bold text-[#f5f2ed] mb-1 font-serif">No Photos Uploaded for {selectedYear}</h4>
          <p className="text-sm text-[#f5f2ed]/70 max-w-md mx-auto font-sans">
            The committee has not added memories for this year yet. Photos can be uploaded easily via the Admin Panel.
          </p>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && currentYearPhotos[activeLightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
          {/* Close Button */}
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-900 border border-amber-500/30 text-amber-200 hover:bg-slate-800 transition-colors z-10"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          {activeLightboxIndex > 0 && (
            <button
              onClick={handlePrevLightbox}
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-200 hover:bg-slate-800 transition-colors z-10"
              aria-label="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {activeLightboxIndex < currentYearPhotos.length - 1 && (
            <button
              onClick={handleNextLightbox}
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-200 hover:bg-slate-800 transition-colors z-10"
              aria-label="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Lightbox Content Container */}
          <div className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center">
            <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 max-h-[75vh] shadow-2xl bg-black">
              <img
                src={currentYearPhotos[activeLightboxIndex].imageUrl}
                alt={currentYearPhotos[activeLightboxIndex].caption}
                className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            {/* Lightbox Caption & Info */}
            <div className="mt-4 text-center max-w-2xl px-4">
              <p className="text-lg font-serif text-amber-100 font-semibold mb-1">
                {currentYearPhotos[activeLightboxIndex].caption}
              </p>
              <p className="text-xs text-amber-400/80">
                Pundal Durga Puja • Year {currentYearPhotos[activeLightboxIndex].year} Archive ({activeLightboxIndex + 1} of {currentYearPhotos.length})
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
