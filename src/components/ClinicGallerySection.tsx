import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Camera,
  Upload,
  Lock,
  LogOut,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  KeyRound,
  Maximize2,
  RotateCcw
} from 'lucide-react';

export interface ClinicGalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  created_at: string;
  isOwnerUpload?: boolean;
}

const GALLERY_CATEGORIES = [
  'All Photos',
  'Clinic & Facilities',
  'Physiotherapy & Rehab',
  'Naturopathy & Yoga',
  'Ayurvedic Store',
  'Events & Camps'
] as const;

const UPLOAD_CATEGORIES = [
  'Clinic & Facilities',
  'Physiotherapy & Rehab',
  'Naturopathy & Yoga',
  'Ayurvedic Store',
  'Events & Camps'
] as const;

const BUILTIN_CLINIC_PHOTOS: ClinicGalleryPhoto[] = [
  {
    id: 'builtin-physio',
    title: 'Physiotherapy & Rehabilitation Wing',
    category: 'Physiotherapy & Rehab',
    caption: 'Dedicated clinical treatment area for orthopaedic mobilization, exercise therapy, and mobility restoration in Matigara.',
    imageUrl: '/src/assets/images/hero_physiotherapy_clinic_1792228796824.jpg',
    created_at: '2026-01-10T09:00:00.000Z',
    isOwnerUpload: false
  },
  {
    id: 'builtin-naturopathy',
    title: 'Botanical Herbs & Naturopathy Unit',
    category: 'Naturopathy & Yoga',
    caption: 'Fresh herbal formulations, botanical remedies, and natural healing therapies prepared under practitioner guidance.',
    imageUrl: '/src/assets/images/naturopathy_wellness_herbs_1792228798011.jpg',
    created_at: '2026-01-09T09:00:00.000Z',
    isOwnerUpload: false
  },
  {
    id: 'builtin-chiro',
    title: 'Spinal & Chiropractic Assessment Room',
    category: 'Clinic & Facilities',
    caption: 'Postural evaluation and gentle joint alignment station for cervical, thoracic, and lumbar care.',
    imageUrl: '/src/assets/images/chiropractic_assessment_1792228798198.jpg',
    created_at: '2026-01-08T09:00:00.000Z',
    isOwnerUpload: false
  },
  {
    id: 'builtin-cupping',
    title: 'Sanitized Cupping Therapy Suite',
    category: 'Physiotherapy & Rehab',
    caption: 'Clean, clinical glass-cup therapy room maintained with single-use hygiene linens and medical sterilization.',
    imageUrl: '/src/assets/images/cupping_therapy_clinic_1792228798582.jpg',
    created_at: '2026-01-07T09:00:00.000Z',
    isOwnerUpload: false
  },
  {
    id: 'builtin-prosthetics',
    title: 'Prosthetics & Orthotics Fitting Lab',
    category: 'Clinic & Facilities',
    caption: 'Custom measurement and trial alignment for spinal braces, orthopaedic footwear, calipers, and mobility devices.',
    imageUrl: '/src/assets/images/prosthetics_orthotics_lab_1792228799597.jpg',
    created_at: '2026-01-06T09:00:00.000Z',
    isOwnerUpload: false
  }
];

async function compressImageForUpload(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Selected file is not a supported image format on this browser.'));
    };
    img.onload = () => {
      try {
        const maxDimension = 1600;
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Image compression is unavailable in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.84);
        URL.revokeObjectURL(objectUrl);
        resolve(compressed);
      } catch {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not process this image on your device.'));
      }
    };
    img.src = objectUrl;
  });
}

export const ClinicGallerySection: React.FC = () => {
  const [uploadedPhotos, setUploadedPhotos] = useState<ClinicGalleryPhoto[]>([]);
  const [hiddenBuiltins, setHiddenBuiltins] = useState<string[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Owner drawer & session state (kept strictly in JS memory, never localStorage)
  const [ownerPanelOpen, setOwnerPanelOpen] = useState(false);
  const [ownerStudioMode, setOwnerStudioMode] = useState<'upload' | 'delete'>('upload');
  const [ownerToken, setOwnerToken] = useState<string | null>(null);
  const [ownerConfigured, setOwnerConfigured] = useState<boolean | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Upload form state
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<string>(UPLOAD_CATEGORIES[0]);
  const [uploadCaption, setUploadCaption] = useState('');
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [processingFile, setProcessingFile] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Inline delete confirm & restore state (replaces window.confirm)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [restoringDefaults, setRestoringDefaults] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchPhotos = useCallback(async () => {
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success && Array.isArray(data.photos)) {
        setUploadedPhotos(
          data.photos.map((p: any) => ({
            ...p,
            isOwnerUpload: true
          }))
        );
        if (Array.isArray(data.hiddenBuiltins)) {
          setHiddenBuiltins(data.hiddenBuiltins);
        }
      }
    } catch {
      // Keep built-in photos visible if network check momentarily fails
    } finally {
      setLoadingGallery(false);
    }
  }, []);

  const fetchOwnerStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/gallery/owner-status');
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.configured === 'boolean') {
        setOwnerConfigured(data.configured);
      }
    } catch {
      setOwnerConfigured(true);
    }
  }, []);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  useEffect(() => {
    if (ownerPanelOpen && ownerConfigured === null) {
      fetchOwnerStatus();
    }
  }, [ownerPanelOpen, ownerConfigured, fetchOwnerStatus]);

  const visibleBuiltinPhotos = BUILTIN_CLINIC_PHOTOS.filter(
    (p) => !hiddenBuiltins.includes(p.id)
  );
  const allPhotos = [...uploadedPhotos, ...visibleBuiltinPhotos];
  const filteredPhotos =
    selectedCategory === 'All Photos'
      ? allPhotos
      : allPhotos.filter((p) => p.category === selectedCategory);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % Math.max(filteredPhotos.length, 1)
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + Math.max(filteredPhotos.length, 1)) % Math.max(filteredPhotos.length, 1)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleOwnerSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 6) {
      setAuthError('Passcode must be at least 6 characters long.');
      return;
    }
    if (passcodeInput.trim() !== confirmPasscodeInput.trim()) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setAuthLoading(true);
    try {
      const res = await fetch('/api/gallery/owner-setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.token) {
        throw new Error(data.error || 'Could not save passcode.');
      }
      setOwnerToken(data.token);
      setOwnerConfigured(true);
      setPasscodeInput('');
      setConfirmPasscodeInput('');
    } catch (err: any) {
      setAuthError(err.message || 'Passcode setup failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleOwnerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passcodeInput.trim()) {
      setAuthError('Please enter your owner passcode.');
      return;
    }

    setAuthLoading(true);
    try {
      const res = await fetch('/api/gallery/owner-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success || !data.token) {
        throw new Error(data.error || 'Sign-in failed.');
      }
      setOwnerToken(data.token);
      setPasscodeInput('');
    } catch (err: any) {
      setAuthError(err.message || 'Incorrect passcode.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadMessage(null);
    if (file.type && !file.type.startsWith('image/')) {
      setUploadMessage({
        type: 'error',
        text: 'Please choose a photo from your phone gallery, camera, or computer.'
      });
      return;
    }

    setProcessingFile(true);
    try {
      const compressedDataUrl = await compressImageForUpload(file);
      setPreviewDataUrl(compressedDataUrl);
      if (!uploadTitle.trim()) {
        const cleanedName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 60);
        setUploadTitle(cleanedName || 'Clinic Photo');
      }
    } catch (err: any) {
      setUploadMessage({
        type: 'error',
        text: err.message || 'Unable to prepare this image.'
      });
    } finally {
      setProcessingFile(false);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerToken) return;
    setUploadMessage(null);

    if (!previewDataUrl) {
      setUploadMessage({ type: 'error', text: 'Please select a photo first.' });
      return;
    }
    if (uploadTitle.trim().length < 2) {
      setUploadMessage({ type: 'error', text: 'Please enter a short photo title.' });
      return;
    }

    setUploading(true);
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ownerToken}`
        },
        body: JSON.stringify({
          title: uploadTitle.trim(),
          category: uploadCategory,
          caption: uploadCaption.trim(),
          imageData: previewDataUrl
        })
      });

      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setOwnerToken(null);
        throw new Error('Owner session expired. Please sign in again.');
      }
      if (!res.ok || !data.success || !data.photo) {
        throw new Error(data.error || 'Could not upload photo.');
      }

      const addedPhoto: ClinicGalleryPhoto = { ...data.photo, isOwnerUpload: true };
      setUploadedPhotos((prev) => [addedPhoto, ...prev]);
      setSelectedCategory('All Photos');
      setUploadTitle('');
      setUploadCaption('');
      setPreviewDataUrl(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setUploadMessage({
        type: 'success',
        text: 'Photo published! It is now visible in the public clinic gallery.'
      });
    } catch (err: any) {
      setUploadMessage({
        type: 'error',
        text: err.message || 'Upload failed. Please try again.'
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    if (!ownerToken) return;
    setDeletingId(photoId);
    setUploadMessage(null);
    try {
      const res = await fetch(`/api/gallery/${encodeURIComponent(photoId)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${ownerToken}`
        }
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setOwnerToken(null);
        throw new Error('Owner session expired. Please sign in again.');
      }
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Delete failed.');
      }

      if (Array.isArray(data.hiddenBuiltins)) {
        setHiddenBuiltins(data.hiddenBuiltins);
      }
      setUploadedPhotos((prev) => prev.filter((p) => p.id !== photoId));
      setPendingDeleteId(null);
      setLightboxIndex(null);
      setUploadMessage({
        type: 'success',
        text: 'Photo removed from the Hospital Photo Showcase.'
      });
    } catch (err: any) {
      setUploadMessage({
        type: 'error',
        text: err.message || 'Unable to delete photo.'
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleRestoreDefaultPhotos = async () => {
    if (!ownerToken) return;
    setRestoringDefaults(true);
    setUploadMessage(null);
    try {
      const res = await fetch('/api/gallery/restore-defaults', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${ownerToken}`
        }
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setOwnerToken(null);
        throw new Error('Owner session expired. Please sign in again.');
      }
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not restore default photos.');
      }
      setHiddenBuiltins([]);
      setUploadMessage({
        type: 'success',
        text: 'Default clinic showcase photos restored.'
      });
    } catch (err: any) {
      setUploadMessage({
        type: 'error',
        text: err.message || 'Unable to restore default photos.'
      });
    } finally {
      setRestoringDefaults(false);
    }
  };

  const activeLightboxPhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex] ? filteredPhotos[lightboxIndex] : null;

  return (
    <section
      id="clinic-gallery"
      className="py-16 md:py-24 bg-gradient-to-br from-[#FFDCCB] via-[#FFF4E8] to-[#CCFBF1] border-b border-[#fcd9c7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C] bg-white px-3.5 py-1 rounded-full border border-orange-200 inline-block shadow-2xs">
              Hospital Photo Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B63] tracking-tight">
              Inside Rajmunni Healthcare
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Explore our treatment rooms, physiotherapy floor, naturopathy studio, and latest clinic updates uploaded directly by our hospital team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (ownerPanelOpen && ownerStudioMode === 'upload') {
                  setOwnerPanelOpen(false);
                } else {
                  setOwnerStudioMode('upload');
                  setOwnerPanelOpen(true);
                }
              }}
              className={`min-h-[44px] px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer ${
                ownerPanelOpen && ownerStudioMode === 'upload'
                  ? 'bg-[#173B63] text-white'
                  : 'bg-white hover:bg-[#145C43] text-[#145C43] hover:text-white border border-emerald-300'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>{ownerPanelOpen && ownerStudioMode === 'upload' ? 'Hide Upload Studio' : 'Owner Photo Upload'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (ownerPanelOpen && ownerStudioMode === 'delete') {
                  setOwnerPanelOpen(false);
                } else {
                  setOwnerStudioMode('delete');
                  setOwnerPanelOpen(true);
                }
              }}
              className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer ${
                ownerPanelOpen && ownerStudioMode === 'delete'
                  ? 'bg-red-700 text-white'
                  : 'bg-white hover:bg-red-600 text-red-700 hover:text-white border border-rose-200'
              }`}
            >
              <Trash2 className="w-4 h-4" />
              <span>{ownerPanelOpen && ownerStudioMode === 'delete' ? 'Hide Delete Panel' : 'Delete Photos'}</span>
            </button>
          </div>
        </div>

        {/* Owner Photo Upload & Delete Studio Drawer */}
        {ownerPanelOpen && (
          <div className="bg-white rounded-3xl border border-emerald-200 shadow-lg p-5 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  ownerToken && ownerStudioMode === 'delete'
                    ? 'bg-rose-50 text-red-600'
                    : 'bg-[#E7F6EF] text-[#145C43]'
                }`}>
                  {!ownerToken ? (
                    <Lock className="w-5 h-5" />
                  ) : ownerStudioMode === 'delete' ? (
                    <Trash2 className="w-5 h-5" />
                  ) : (
                    <Upload className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#173B63]">
                    {!ownerToken
                      ? 'Owner Verification Required'
                      : ownerStudioMode === 'delete'
                      ? 'Delete & Manage Showcase Photos'
                      : 'Clinic Owner Photo Uploader'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {!ownerToken
                      ? 'Only the clinic owner can upload or delete showcase photos.'
                      : ownerStudioMode === 'delete'
                      ? 'Remove any photo below or directly from the Hospital Photo Showcase cards.'
                      : 'Upload photos directly from your phone camera, gallery, or computer.'}
                  </p>
                </div>
              </div>

              {ownerToken && (
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setOwnerStudioMode('upload')}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      ownerStudioMode === 'upload'
                        ? 'bg-[#145C43] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOwnerStudioMode('delete')}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      ownerStudioMode === 'delete'
                        ? 'bg-red-600 text-white'
                        : 'bg-rose-50 text-red-700 hover:bg-rose-100'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete ({allPhotos.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOwnerToken(null);
                      setUploadMessage(null);
                      setPendingDeleteId(null);
                    }}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Lock</span>
                  </button>
                </div>
              )}
            </div>

            {!ownerToken ? (
              ownerConfigured === false ? (
                <form onSubmit={handleOwnerSetup} className="max-w-md space-y-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                    <KeyRound className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>First-Time Setup:</strong> Choose a private owner passcode (at least 6 characters) to protect your photo uploader.
                    </span>
                  </div>

                  {authError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="owner-pass-setup">
                        Create Owner Passcode
                      </label>
                      <input
                        id="owner-pass-setup"
                        type="password"
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="owner-pass-confirm">
                        Confirm Passcode
                      </label>
                      <input
                        id="owner-pass-confirm"
                        type="password"
                        value={confirmPasscodeInput}
                        onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                        placeholder="Re-enter passcode"
                        className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="min-h-[44px] bg-[#145C43] hover:bg-[#0e4431] text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
                    <span>Save Passcode & Unlock</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleOwnerLogin} className="max-w-md space-y-4">
                  {authError && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="owner-pass-login">
                      Owner Passcode
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        id="owner-pass-login"
                        type="password"
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        placeholder="Enter owner passcode"
                        className="flex-1 min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                        required
                      />
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="min-h-[44px] bg-[#145C43] hover:bg-[#0e4431] text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shrink-0"
                      >
                        {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                        <span>Unlock Uploader</span>
                      </button>
                    </div>
                  </div>
                </form>
              )
            ) : ownerStudioMode === 'delete' ? (
              <div className="space-y-4">
                {uploadMessage && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                      uploadMessage.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                  >
                    {uploadMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    )}
                    <span>{uploadMessage.text}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-slate-600">
                    Showing all <strong>{allPhotos.length}</strong> photos currently live in the Hospital Photo Showcase.
                  </p>
                  {hiddenBuiltins.length > 0 && (
                    <button
                      type="button"
                      disabled={restoringDefaults}
                      onClick={handleRestoreDefaultPhotos}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#145C43] border border-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {restoringDefaults ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <RotateCcw className="w-3.5 h-3.5" />
                      )}
                      <span>Restore Default Photos ({hiddenBuiltins.length})</span>
                    </button>
                  )}
                </div>

                {allPhotos.length === 0 ? (
                  <div className="p-8 rounded-2xl border border-dashed border-slate-300 text-center space-y-2">
                    <ImageIcon className="w-8 h-8 text-slate-300 mx-auto" />
                    <div className="text-sm font-bold text-slate-700">No showcase photos right now</div>
                    <p className="text-xs text-slate-500">
                      Upload a new clinic photo or restore the default showcase photos above.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {allPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200 bg-slate-50/70"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={photo.imageUrl}
                            alt={photo.title}
                            className="w-16 h-12 rounded-xl object-cover shrink-0 border border-white shadow-2xs"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#173B63] truncate">{photo.title}</div>
                            <div className="text-[11px] text-slate-500 truncate">{photo.category}</div>
                          </div>
                        </div>

                        {pendingDeleteId === photo.id ? (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              disabled={deletingId === photo.id}
                              onClick={() => handleDeletePhoto(photo.id)}
                              className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-700 text-white cursor-pointer disabled:opacity-50"
                            >
                              {deletingId === photo.id ? 'Deleting...' : 'Confirm'}
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(photo.id)}
                            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white hover:bg-red-50 border border-rose-200 text-red-600 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleUploadSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Mobile-friendly Photo Selector & Live Preview */}
                <div className="lg:col-span-5 space-y-3">
                  <label
                    htmlFor="clinic-photo-input"
                    className="block border-2 border-dashed border-emerald-300 hover:border-[#145C43] bg-[#E7F6EF]/40 hover:bg-[#E7F6EF]/70 rounded-2xl p-4 text-center cursor-pointer transition-colors"
                  >
                    {previewDataUrl ? (
                      <div className="space-y-2">
                        <img
                          src={previewDataUrl}
                          alt="Selected clinic photo preview"
                          className="w-full h-48 object-cover rounded-xl border border-white shadow-xs"
                        />
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#145C43]">
                          <Camera className="w-3.5 h-3.5" />
                          <span>Tap to Change Photo</span>
                        </span>
                      </div>
                    ) : (
                      <div className="py-8 space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-white text-[#145C43] flex items-center justify-center mx-auto shadow-2xs">
                          {processingFile ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                          ) : (
                            <Camera className="w-6 h-6" />
                          )}
                        </div>
                        <div className="text-sm font-bold text-[#173B63]">
                          Tap to Choose Photo or Take Picture
                        </div>
                        <div className="text-xs text-slate-500">
                          Supports JPEG, PNG, WebP (auto-optimized for mobile & web)
                        </div>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      id="clinic-photo-input"
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelected}
                      className="sr-only"
                    />
                  </label>
                </div>

                {/* Right: Metadata & Publish */}
                <div className="lg:col-span-7 space-y-4">
                  {uploadMessage && (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                        uploadMessage.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-red-50 border-red-200 text-red-800'
                      }`}
                    >
                      {uploadMessage.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                      <span>{uploadMessage.text}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="photo-title">
                        Photo Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="photo-title"
                        type="text"
                        maxLength={80}
                        value={uploadTitle}
                        onChange={(e) => setUploadTitle(e.target.value)}
                        placeholder="e.g. Morning Yoga Therapy Session"
                        className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="photo-category">
                        Gallery Category
                      </label>
                      <select
                        id="photo-category"
                        value={uploadCategory}
                        onChange={(e) => setUploadCategory(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] bg-white"
                      >
                        {UPLOAD_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="photo-caption">
                      Short Description (Optional)
                    </label>
                    <textarea
                      id="photo-caption"
                      rows={2}
                      maxLength={250}
                      value={uploadCaption}
                      onChange={(e) => setUploadCaption(e.target.value)}
                      placeholder="Brief context for patients visiting the website..."
                      className="w-full px-3.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={uploading || processingFile || !previewDataUrl}
                      className="min-h-[44px] bg-[#145C43] hover:bg-[#0e4431] text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
                    >
                      {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                      <span>{uploading ? 'Publishing Photo...' : 'Publish to Website'}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Horizontal Scrollable Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#173B63] to-[#145C43] text-white shadow-sm'
                  : 'bg-white/95 hover:bg-gradient-to-r hover:from-orange-50 hover:to-emerald-50 text-slate-700 border border-orange-200/90 hover:border-emerald-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Photo Grid */}
        {loadingGallery ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-72 rounded-3xl bg-white/70 border border-slate-200 animate-pulse" />
            ))}
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="bg-white rounded-3xl border border-dashed border-orange-300 p-10 text-center space-y-2">
            <ImageIcon className="w-10 h-10 text-orange-300 mx-auto" />
            <h3 className="text-base font-bold text-[#173B63]">No photos in this category yet</h3>
            <p className="text-xs text-slate-500">
              Select another category or use Owner Photo Upload to add new photos.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo, idx) => (
              <article
                key={photo.id}
                className="bg-gradient-to-b from-white via-white to-[#FFF7ED]/60 rounded-3xl border border-orange-200/70 hover:border-[#21A179] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Tap to Expand</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#21A179]">
                      <span>{photo.category}</span>
                      {photo.isOwnerUpload && (
                        <span className="text-[#C2410C]">Clinic Update</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-[#173B63] leading-snug">
                      {photo.title}
                    </h3>
                    {photo.caption && (
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {photo.caption}
                      </p>
                    )}
                  </div>

                  {/* Owner Delete Control (for all showcase photos) */}
                  {ownerToken && (
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      {pendingDeleteId === photo.id ? (
                        <div className="flex items-center justify-between w-full gap-2">
                          <span className="text-[11px] font-semibold text-red-700">Delete this photo?</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              disabled={deletingId === photo.id}
                              onClick={() => handleDeletePhoto(photo.id)}
                              className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-700 text-white cursor-pointer disabled:opacity-50"
                            >
                              {deletingId === photo.id ? 'Deleting...' : 'Confirm'}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(photo.id)}
                          className="min-h-[36px] text-xs font-bold text-red-600 hover:text-red-800 hover:bg-rose-50 px-2.5 py-1 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Photo</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Responsive Fullscreen Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[92dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo view"
              className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[64dvh] sm:max-h-[70dvh] overflow-hidden">
              <img
                src={activeLightboxPhoto.imageUrl}
                alt={activeLightboxPhoto.title}
                className="max-h-[64dvh] sm:max-h-[70dvh] w-full object-contain"
                referrerPolicy="no-referrer"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#21A179]">
                  {activeLightboxPhoto.category}
                </span>
                <h3 className="text-lg font-bold text-[#173B63]">{activeLightboxPhoto.title}</h3>
                {activeLightboxPhoto.caption && (
                  <p className="text-xs sm:text-sm text-slate-600">{activeLightboxPhoto.caption}</p>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {ownerToken && (
                  pendingDeleteId === activeLightboxPhoto.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(null)}
                        className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === activeLightboxPhoto.id}
                        onClick={() => handleDeletePhoto(activeLightboxPhoto.id)}
                        className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-700 text-white cursor-pointer disabled:opacity-50"
                      >
                        {deletingId === activeLightboxPhoto.id ? 'Deleting...' : 'Confirm Delete'}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(activeLightboxPhoto.id)}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-red-700 border border-rose-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Photo</span>
                    </button>
                  )
                )}
                <span className="text-xs font-mono text-slate-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
