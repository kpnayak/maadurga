import React, { useState } from 'react';
import { PhotoItem, PujaInfo } from '../types';
import { 
  addPhotoToStorageAndFirestore, 
  deletePhotoItem, 
  updatePhotosOrder, 
  updatePujaInfoData, 
  logoutAdmin 
} from '../firebase';
import { 
  Upload, 
  Trash2, 
  MoveUp, 
  MoveDown, 
  Edit3, 
  LogOut, 
  Image as ImageIcon, 
  Calendar, 
  Save, 
  Check, 
  Plus, 
  FolderPlus, 
  Sparkles, 
  AlertCircle,
  Loader2
} from 'lucide-react';

interface AdminDashboardProps {
  photos: PhotoItem[];
  pujaInfo: PujaInfo;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ photos, pujaInfo, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'manage_photos' | 'edit_info'>('upload');

  // --- 1. PHOTO UPLOAD STATE ---
  const [uploadYear, setUploadYear] = useState<string>('2026');
  const [uploadCaption, setUploadCaption] = useState<string>('');
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // --- 2. EDIT PUJA INFO STATE ---
  const [pujaDates, setPujaDates] = useState<string>(pujaInfo.pujaDates || '');
  const [historyText, setHistoryText] = useState<string>(pujaInfo.historyText || '');
  const [committeeMessage, setCommitteeMessage] = useState<string>(pujaInfo.committeeMessage || '');
  const [infoSaving, setInfoSaving] = useState<boolean>(false);
  const [infoSuccess, setInfoSuccess] = useState<boolean>(false);

  // --- 3. MANAGE PHOTOS FILTER & DELETION ---
  const [filterYear, setFilterYear] = useState<string>('ALL');
  const [deletingPhotoId, setDeletingPhotoId] = useState<string | null>(null);

  // Existing years list
  const existingYears = Array.from(new Set(photos.map((p) => p.year))).sort((a, b) => Number(b) - Number(a));

  // --- HANDLE PHOTO UPLOAD ---
  const handlePhotoUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFiles || selectedFiles.length === 0) {
      setUploadError('Please select at least one photo file to upload.');
      return;
    }

    setUploading(true);
    setUploadError(null);
    setUploadSuccess(null);

    try {
      const year = uploadYear.trim();
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const caption = uploadCaption.trim() || `${file.name.replace(/\.[^/.]+$/, '')}`;
        const currentYearCount = photos.filter(p => p.year === year).length;
        await addPhotoToStorageAndFirestore(year, caption, file, currentYearCount + i + 1);
      }

      setUploadSuccess(`Successfully uploaded ${selectedFiles.length} photo(s) to Year ${uploadYear}!`);
      setSelectedFiles(null);
      setUploadCaption('');
      // Reset file input element if needed
      const fileInput = document.getElementById('admin-photo-input') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setUploadError(msg);
    } finally {
      setUploading(false);
    }
  };

  // --- HANDLE DELETE PHOTO ---
  const handleDeletePhoto = async (photoId: string, year: string, imageUrl: string) => {
    if (window.confirm('Are you sure you want to delete this photo from the gallery?')) {
      setDeletingPhotoId(photoId);
      try {
        await deletePhotoItem(photoId, year, imageUrl);
      } catch (err) {
        alert('Failed to delete photo: ' + err);
      } finally {
        setDeletingPhotoId(null);
      }
    }
  };

  // --- HANDLE REORDER PHOTOS ---
  const handleMovePhoto = async (index: number, direction: 'up' | 'down') => {
    const targetList = filterYear === 'ALL' ? photos : photos.filter(p => p.year === filterYear);
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= targetList.length) return;

    const updated = [...targetList];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;

    await updatePhotosOrder(updated);
  };

  // --- HANDLE SAVE PUJA INFO ---
  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfoSaving(true);
    setInfoSuccess(false);

    try {
      await updatePujaInfoData({
        pujaDates: pujaDates.trim(),
        historyText: historyText.trim(),
        committeeMessage: committeeMessage.trim()
      });
      setInfoSuccess(true);
      setTimeout(() => setInfoSuccess(false), 3000);
    } catch (err) {
      alert('Failed saving puja info: ' + err);
    } finally {
      setInfoSaving(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    onLogout();
  };

  const filteredPhotos = filterYear === 'ALL' ? photos : photos.filter(p => p.year === filterYear);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 font-sans">
      
      {/* Top Header & Logout */}
      <div className="bg-[#2a1a1a]/90 backdrop-blur-xl border border-[#D4AF37]/35 p-6 sm:p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-xs uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>AUTHENTICATED COMMITTEE SESSION</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-[#f5f2ed]">
            Mandap Content Management Portal
          </h1>
          <p className="text-xs sm:text-sm text-[#f5f2ed]/70 mt-1">
            Upload photos, reorder memories, and edit live puja details for public view.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="px-5 py-2.5 rounded-xl bg-[#4a0404]/90 border border-rose-500/40 text-rose-200 hover:bg-rose-900 font-semibold text-sm transition-colors flex items-center gap-2 shrink-0"
        >
          <LogOut className="w-4 h-4 text-rose-400" />
          <span>Logout Admin</span>
        </button>
      </div>

      {/* Dashboard Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-[#D4AF37]/20 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'upload'
              ? 'bg-[#D4AF37] text-[#1a0505] shadow-lg shadow-[#D4AF37]/20'
              : 'bg-[#2a1a1a]/80 text-[#f5f2ed]/80 hover:bg-[#D4AF37]/10 border border-[#D4AF37]/25'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>Upload Photos</span>
        </button>

        <button
          onClick={() => setActiveTab('manage_photos')}
          className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'manage_photos'
              ? 'bg-[#D4AF37] text-[#1a0505] shadow-lg shadow-[#D4AF37]/20'
              : 'bg-[#2a1a1a]/80 text-[#f5f2ed]/80 hover:bg-[#D4AF37]/10 border border-[#D4AF37]/25'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Manage / Reorder Gallery ({photos.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('edit_info')}
          className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'edit_info'
              ? 'bg-[#D4AF37] text-[#1a0505] shadow-lg shadow-[#D4AF37]/20'
              : 'bg-[#2a1a1a]/80 text-[#f5f2ed]/80 hover:bg-[#D4AF37]/10 border border-[#D4AF37]/25'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Puja Dates & Info</span>
        </button>
      </div>

      {/* --- TAB 1: PHOTO UPLOAD FORM --- */}
      {activeTab === 'upload' && (
        <div className="bg-[#2a1a1a]/90 backdrop-blur-xl border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="border-b border-[#D4AF37]/20 pb-4">
            <h3 className="text-xl font-bold font-serif text-[#f5f2ed] flex items-center gap-2">
              <FolderPlus className="w-5 h-5 text-[#D4AF37]" />
              <span>Upload New Photos to Firebase Storage & Gallery</span>
            </h3>
            <p className="text-xs text-[#f5f2ed]/60 mt-1">
              Select or type a year to tag the folder, add a description, and choose photo files.
            </p>
          </div>

          {uploadSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{uploadSuccess}</span>
            </div>
          )}

          {uploadError && (
            <div className="p-4 rounded-xl bg-[#4a0404]/90 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{uploadError}</span>
            </div>
          )}

          <form onSubmit={handlePhotoUpload} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Year Folder Selector / Custom Year Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                  Select or Enter Celebration Year
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2026"
                    value={uploadYear}
                    onChange={(e) => setUploadYear(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm font-bold"
                  />
                  {existingYears.length > 0 && (
                    <select
                      onChange={(e) => {
                        if (e.target.value) setUploadYear(e.target.value);
                      }}
                      className="px-3 py-2.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 text-[#f5f2ed] text-xs"
                    >
                      <option value="">Existing Years...</option>
                      {existingYears.map((y) => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Photo Caption */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                  Caption / Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Evening Sandhya Aarti with traditional Dhak drum performance"
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm"
                />
              </div>

            </div>

            {/* File Drop / Select Area */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                Select Photo File(s)
              </label>
              <div className="border-2 border-dashed border-[#D4AF37]/40 hover:border-[#D4AF37] rounded-2xl p-8 text-center bg-[#1a0505]/60 transition-colors">
                <Upload className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                <p className="text-sm font-semibold text-[#f5f2ed] mb-1">
                  Click to browse photos from device
                </p>
                <p className="text-xs text-[#f5f2ed]/50 mb-4">
                  Supports JPG, PNG, WebP image formats (Multi-file upload supported)
                </p>
                <input
                  id="admin-photo-input"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => setSelectedFiles(e.target.files)}
                  className="block w-full max-w-xs mx-auto text-xs text-[#f5f2ed]/80 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#D4AF37] file:text-[#1a0505] hover:file:bg-amber-400 cursor-pointer"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#1a0505] font-bold text-sm shadow-xl shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {uploading ? (
                <span>Uploading & Generating Thumbnails...</span>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Publish Photo(s) to Year {uploadYear} Archive</span>
                </>
              )}
            </button>

          </form>
        </div>
      )}

      {/* --- TAB 2: MANAGE & REORDER PHOTOS --- */}
      {activeTab === 'manage_photos' && (
        <div className="bg-[#2a1a1a]/90 backdrop-blur-xl border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
            <div>
              <h3 className="text-xl font-bold font-serif text-[#f5f2ed]">
                Manage & Reorder Gallery Photos
              </h3>
              <p className="text-xs text-[#f5f2ed]/60 mt-0.5">
                Delete unwanted photos or adjust display order using up/down controls.
              </p>
            </div>

            {/* Filter by Year */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#D4AF37]">Filter Year:</span>
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 text-[#f5f2ed] text-xs font-bold"
              >
                <option value="ALL">All Years ({photos.length})</option>
                {existingYears.map((y) => (
                  <option key={y} value={y}>Year {y}</option>
                ))}
              </select>
            </div>
          </div>

          {filteredPhotos.length > 0 ? (
            <div className="space-y-3">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="bg-[#1a0505] p-4 rounded-2xl border border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-[#D4AF37]/40 transition-colors"
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={photo.thumbnailUrl || photo.imageUrl}
                      alt={photo.caption}
                      className="w-16 h-16 object-cover rounded-xl border border-[#D4AF37]/30 shrink-0"
                    />
                    <div>
                      <div className="inline-block px-2 py-0.5 rounded bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-bold uppercase mb-1">
                        Year {photo.year}
                      </div>
                      <p className="text-sm font-medium text-[#f5f2ed] line-clamp-1">
                        {photo.caption}
                      </p>
                    </div>
                  </div>

                  {/* Order & Delete Action Controls */}
                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end border-t sm:border-t-0 border-[#D4AF37]/10 pt-2 sm:pt-0">
                    <button
                      onClick={() => handleMovePhoto(index, 'up')}
                      disabled={index === 0}
                      className="p-2 rounded-lg bg-[#2a1a1a] border border-[#D4AF37]/25 text-[#D4AF37] hover:bg-[#3a2a2a] disabled:opacity-30"
                      title="Move Up"
                    >
                      <MoveUp className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleMovePhoto(index, 'down')}
                      disabled={index === filteredPhotos.length - 1}
                      className="p-2 rounded-lg bg-[#2a1a1a] border border-[#D4AF37]/25 text-[#D4AF37] hover:bg-[#3a2a2a] disabled:opacity-30"
                      title="Move Down"
                    >
                      <MoveDown className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDeletePhoto(photo.id, photo.year, photo.imageUrl)}
                      disabled={deletingPhotoId === photo.id}
                      className="p-2 rounded-lg bg-[#4a0404]/90 border border-rose-500/40 text-rose-300 hover:bg-rose-900 transition-colors ml-2 disabled:opacity-50 cursor-pointer"
                      title="Delete Photo"
                    >
                      {deletingPhotoId === photo.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-300" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-[#f5f2ed]/60 text-sm">
              No photos found for year filter: {filterYear}
            </div>
          )}

        </div>
      )}

      {/* --- TAB 3: EDIT KEY PUJA INFO --- */}
      {activeTab === 'edit_info' && (
        <div className="bg-[#2a1a1a]/90 backdrop-blur-xl border border-[#D4AF37]/35 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="border-b border-[#D4AF37]/20 pb-4">
            <h3 className="text-xl font-bold font-serif text-[#f5f2ed] flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-[#D4AF37]" />
              <span>Edit Live Mandap Information & Dates</span>
            </h3>
            <p className="text-xs text-[#f5f2ed]/60 mt-1">
              Changes saved here instantly update Part 1's Public Website About Section.
            </p>
          </div>

          {infoSuccess && (
            <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Puja information successfully updated and saved to Firestore!</span>
            </div>
          )}

          <form onSubmit={handleSaveInfo} className="space-y-6">
            
            {/* Festival Dates */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                Festival Dates Header
              </label>
              <input
                type="text"
                required
                value={pujaDates}
                onChange={(e) => setPujaDates(e.target.value)}
                placeholder="e.g. October 18 – October 22, 2026 (Maha Sasthi to Maha Dashami)"
                className="w-full px-4 py-3 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm font-semibold"
              />
            </div>

            {/* Mandap History */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                Mandap History & Traditions
              </label>
              <textarea
                rows={5}
                required
                value={historyText}
                onChange={(e) => setHistoryText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm leading-relaxed"
              />
            </div>

            {/* Committee Message */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">
                Committee Welcome Message
              </label>
              <textarea
                rows={4}
                required
                value={committeeMessage}
                onChange={(e) => setCommitteeMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1a0505] border border-[#D4AF37]/30 focus:border-[#D4AF37] text-[#f5f2ed] text-sm leading-relaxed font-serif italic"
              />
            </div>

            <button
              type="submit"
              disabled={infoSaving}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#1a0505] font-bold text-sm shadow-xl shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {infoSaving ? (
                <span>Saving to Firestore...</span>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Save Live Changes to Public Website</span>
                </>
              )}
            </button>

          </form>
        </div>
      )}

    </div>
  );
};
