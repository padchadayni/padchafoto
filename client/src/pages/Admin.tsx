// PADCHAFOTO - Admin Page
// Design: Dark Luxury Editorial — Admin dashboard for managing portfolio
// Features: Add/Edit/Delete jobs, Upload photos, Set job names
// Data stored in localStorage (Cloudflare Pages compatible)

import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'wouter';
import { uploadToR2 } from '@/lib/r2-upload';
import {
  Plus, Edit2, Trash2, Upload, X, Save, ArrowLeft,
  Eye, EyeOff, Camera, LogIn, LogOut, Image as ImageIcon,
  ChevronDown, ChevronUp, GripVertical
} from 'lucide-react';
import {
  getPortfolioData, savePortfolioData, addJob, updateJob, deleteJob,
  generateId, fileToDataUrl, CATEGORY_LABELS,
} from '@/lib/portfolioData';
import type { PortfolioJob, PhotoCategory, Photo } from '@/lib/portfolioData';

const ADMIN_PASSWORD = 'padchafoto2024';

type AdminView = 'list' | 'add' | 'edit';

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [view, setView] = useState<AdminView>('list');
  const [jobs, setJobs] = useState<PortfolioJob[]>([]);
  const [editingJob, setEditingJob] = useState<PortfolioJob | null>(null);

  // Check session
  useEffect(() => {
    const auth = sessionStorage.getItem('padchafoto_admin');
    if (auth === 'true') setAuthenticated(true);
  }, []);

  const loadJobs = useCallback(() => {
    const data = getPortfolioData();
    setJobs(data.jobs);
  }, []);

  useEffect(() => {
    if (authenticated) loadJobs();
  }, [authenticated, loadJobs]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      sessionStorage.setItem('padchafoto_admin', 'true');
      setAuthError('');
    } else {
      setAuthError('รหัสผ่านไม่ถูกต้อง');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    sessionStorage.removeItem('padchafoto_admin');
    setPassword('');
  };

  const handleDelete = (jobId: string, jobTitle: string) => {
    if (window.confirm(`ต้องการลบงาน "${jobTitle}" ใช่หรือไม่?`)) {
      deleteJob(jobId);
      loadJobs();
    }
  };

  const handleEdit = (job: PortfolioJob) => {
    setEditingJob({ ...job, photos: [...job.photos] });
    setView('edit');
  };

  const handleAdd = () => {
    setEditingJob({
      id: generateId(),
      title: '',
      clientName: '',
      category: 'wedding',
      date: new Date().toISOString().split('T')[0],
      coverPhoto: '',
      photos: [],
      description: '',
    });
    setView('add');
  };

  const handleSave = (job: PortfolioJob) => {
    if (view === 'add') {
      addJob(job);
    } else {
      updateJob(job);
    }
    loadJobs();
    setView('list');
    setEditingJob(null);
  };

  // ── LOGIN ──
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B6914] flex items-center justify-center mx-auto mb-4">
              <Camera size={20} className="text-black" />
            </div>
            <h1 className="font-['Playfair_Display'] text-2xl font-bold text-white">Admin</h1>
            <p className="text-white/40 text-sm font-['DM_Sans'] mt-1">PADCHAFOTO</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">
                รหัสผ่าน
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#0E0E0E] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors"
              />
              {authError && <p className="text-red-400 text-xs font-['DM_Sans'] mt-2">{authError}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300"
            >
              <LogIn size={14} />
              เข้าสู่ระบบ
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-white/30 text-xs font-['DM_Sans'] hover:text-white/50 transition-colors">
              ← กลับหน้าหลัก
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── ADD / EDIT FORM ──
  if ((view === 'add' || view === 'edit') && editingJob) {
    return (
      <JobForm
        job={editingJob}
        isNew={view === 'add'}
        onSave={handleSave}
        onCancel={() => { setView('list'); setEditingJob(null); }}
      />
    );
  }

  // ── LIST ──
  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[#C9A96E] text-xs tracking-[0.4em] uppercase font-['DM_Sans'] mb-1">จัดการผลงาน</p>
            <h1 className="font-['Playfair_Display'] text-3xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-white/40 text-sm font-['DM_Sans'] hover:text-white transition-colors"
            >
              <Eye size={14} />
              ดูเว็บ
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-white/10 text-white/40 text-sm font-['DM_Sans'] hover:border-red-500/50 hover:text-red-400 transition-all duration-300"
            >
              <LogOut size={14} />
              ออกจากระบบ
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'งานทั้งหมด', value: jobs.length },
            { label: 'งานแต่งงาน', value: jobs.filter((j) => j.category === 'wedding').length },
            { label: 'งานบวช', value: jobs.filter((j) => j.category === 'ordination').length },
            { label: 'งานพิธี', value: jobs.filter((j) => j.category === 'ceremony').length },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#0E0E0E] border border-white/5 p-5 text-center">
              <div className="font-['Playfair_Display'] text-3xl font-bold text-[#C9A96E]">{stat.value}</div>
              <div className="text-white/40 text-xs font-['DM_Sans'] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Add Button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-3 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300"
          >
            <Plus size={16} />
            เพิ่มงานใหม่
          </button>
        </div>

        {/* Jobs List */}
        <div className="space-y-3">
          {jobs.length === 0 ? (
            <div className="text-center py-16 border border-white/5 bg-[#0E0E0E]">
              <Camera size={32} className="text-white/20 mx-auto mb-3" />
              <p className="text-white/30 font-['DM_Sans']">ยังไม่มีผลงาน กดเพิ่มงานใหม่เพื่อเริ่มต้น</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center gap-4 bg-[#0E0E0E] border border-white/5 p-4 hover:border-white/10 transition-colors duration-300"
              >
                {/* Cover thumb */}
                <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-[#141414]">
                  {job.coverPhoto ? (
                    <img src={job.coverPhoto} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon size={16} className="text-white/20" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#C9A96E] text-[10px] tracking-[0.2em] uppercase font-['DM_Sans']">
                      {CATEGORY_LABELS[job.category]}
                    </span>
                    <span className="text-white/20 text-xs">·</span>
                    <span className="text-white/30 text-xs font-['DM_Sans']">
                      {new Date(job.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-white font-semibold truncate">{job.title}</h3>
                  <p className="text-white/30 text-xs font-['DM_Sans'] mt-0.5">{job.photos.length} รูปภาพ</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/portfolio/${job.id}`}
                    className="w-8 h-8 flex items-center justify-center text-white/30 hover:text-white transition-colors"
                    title="ดูผลงาน"
                  >
                    <Eye size={14} />
                  </Link>
                  <button
                    onClick={() => handleEdit(job)}
                    className="w-8 h-8 flex items-center justify-center text-white/30 hover:text-[#C9A96E] transition-colors"
                    title="แก้ไข"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(job.id, job.title)}
                    className="w-8 h-8 flex items-center justify-center text-white/30 hover:text-red-400 transition-colors"
                    title="ลบ"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── JOB FORM COMPONENT ──
function JobForm({
  job: initialJob,
  isNew,
  onSave,
  onCancel,
}: {
  job: PortfolioJob;
  isNew: boolean;
  onSave: (job: PortfolioJob) => void;
  onCancel: () => void;
}) {
  const [job, setJob] = useState<PortfolioJob>(initialJob);
  const [uploading, setUploading] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleFieldChange = (field: keyof PortfolioJob, value: string) => {
    setJob((prev) => ({ ...prev, [field]: value }));
  };

  const handleCoverUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setUploadingCover(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      setJob((prev) => ({ ...prev, coverPhoto: dataUrl }));
    } finally {
      setUploadingCover(false);
    }
  };

const handlePhotosUpload = async (files: FileList | File[]) => {
  const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
  if (imageFiles.length === 0) return;
  setUploading(true);
  try {
    const newPhotos: Photo[] = await Promise.all(
      imageFiles.map(async (file) => {
        // ลองอัพโหลดไปยัง R2 ก่อน
        const r2Url = await uploadToR2(file);
        if (r2Url) {
          return {
            id: generateId(),
            url: r2Url,
            caption: file.name.replace(/\.[^.]+$/, ''),
          };
        }
        // Fallback: ใช้ localStorage
        return {
          id: generateId(),
          url: await fileToDataUrl(file),
          caption: file.name.replace(/\.[^.]+$/, ''),
        };
      })
    );
    setJob((prev) => ({ ...prev, photos: [...prev.photos, ...newPhotos] }));
  } finally {
    setUploading(false);
  }
};

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    await handlePhotosUpload(e.dataTransfer.files);
  }, []);

  const updatePhotoCaption = (photoId: string, caption: string) => {
    setJob((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === photoId ? { ...p, caption } : p)),
    }));
  };

  const removePhoto = (photoId: string) => {
    setJob((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!job.title.trim()) { alert('กรุณาใส่ชื่องาน'); return; }
    onSave(job);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 text-white/40 text-sm font-['DM_Sans'] hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            กลับ
          </button>
          <div>
            <h1 className="font-['Playfair_Display'] text-3xl font-bold text-white">
              {isNew ? 'เพิ่มงานใหม่' : 'แก้ไขงาน'}
            </h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="bg-[#0E0E0E] border border-white/5 p-6">
            <h2 className="text-white/60 text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-6">ข้อมูลงาน</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">ชื่องาน *</label>
                <input
                  type="text"
                  required
                  value={job.title}
                  onChange={(e) => handleFieldChange('title', e.target.value)}
                  placeholder="เช่น งานแต่งงาน คุณอ้อม & คุณเอก"
                  className="w-full bg-[#141414] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors"
                />
              </div>
              <div>
                <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">ชื่อลูกค้า</label>
                <input
                  type="text"
                  value={job.clientName}
                  onChange={(e) => handleFieldChange('clientName', e.target.value)}
                  placeholder="คุณ..."
                  className="w-full bg-[#141414] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors"
                />
              </div>
              <div>
                <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">ประเภทงาน *</label>
                <select
                  required
                  value={job.category}
                  onChange={(e) => handleFieldChange('category', e.target.value as PhotoCategory)}
                  className="w-full bg-[#141414] border border-white/10 text-white px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors appearance-none"
                >
                  <option value="wedding" className="bg-[#141414]">งานแต่งงาน</option>
                  <option value="ordination" className="bg-[#141414]">งานบวช</option>
                  <option value="ceremony" className="bg-[#141414]">งานพิธี</option>
                  <option value="portrait" className="bg-[#141414]">ถ่ายภาพบุคคล</option>
                </select>
              </div>
              <div>
                <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">วันที่งาน *</label>
                <input
                  type="date"
                  required
                  value={job.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  className="w-full bg-[#141414] border border-white/10 text-white px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">คำอธิบาย</label>
                <input
                  type="text"
                  value={job.description || ''}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="คำอธิบายสั้นๆ เกี่ยวกับงาน"
                  className="w-full bg-[#141414] border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Cover Photo */}
          <div className="bg-[#0E0E0E] border border-white/5 p-6">
            <h2 className="text-white/60 text-xs tracking-[0.3em] uppercase font-['DM_Sans'] mb-6">รูปปก (Cover Photo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              {/* Preview */}
              <div className="aspect-[4/3] bg-[#141414] border border-white/5 overflow-hidden">
                {job.coverPhoto ? (
                  <img src={job.coverPhoto} alt="Cover" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                    <ImageIcon size={24} className="text-white/20" />
                    <p className="text-white/20 text-xs font-['DM_Sans']">ยังไม่มีรูปปก</p>
                  </div>
                )}
              </div>
              {/* Upload */}
              <div className="space-y-3">
                <p className="text-white/40 text-sm font-['DM_Sans']">อัพโหลดรูปปกสำหรับแสดงในหน้าผลงาน</p>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleCoverUpload(e.target.files[0])}
                />
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  disabled={uploadingCover}
                  className="flex items-center gap-2 px-5 py-2.5 border border-white/20 text-white/60 text-sm font-['DM_Sans'] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300 disabled:opacity-50"
                >
                  {uploadingCover ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
                  ) : (
                    <Upload size={14} />
                  )}
                  {uploadingCover ? 'กำลังอัพโหลด...' : 'เลือกรูปปก'}
                </button>
                {job.coverPhoto && (
                  <button
                    type="button"
                    onClick={() => setJob((prev) => ({ ...prev, coverPhoto: '' }))}
                    className="flex items-center gap-2 text-red-400/60 text-xs font-['DM_Sans'] hover:text-red-400 transition-colors"
                  >
                    <X size={12} />
                    ลบรูปปก
                  </button>
                )}
                <div className="mt-4">
                  <label className="block text-white/40 text-xs tracking-[0.2em] uppercase font-['DM_Sans'] mb-2">หรือใส่ URL รูปภาพ</label>
                  <input
                    type="url"
                    value={job.coverPhoto.startsWith('data:') ? '' : job.coverPhoto}
                    onChange={(e) => handleFieldChange('coverPhoto', e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[#141414] border border-white/10 text-white placeholder-white/20 px-4 py-2.5 text-sm font-['DM_Sans'] focus:outline-none focus:border-[#C9A96E] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Photos */}
          <div className="bg-[#0E0E0E] border border-white/5 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white/60 text-xs tracking-[0.3em] uppercase font-['DM_Sans']">
                รูปภาพในแกลเลอรี่ ({job.photos.length} รูป)
              </h2>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handlePhotosUpload(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white/60 text-sm font-['DM_Sans'] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all duration-300 disabled:opacity-50"
              >
                {uploading ? (
                  <div className="w-3 h-3 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                {uploading ? 'กำลังอัพโหลด...' : 'เพิ่มรูปภาพ'}
              </button>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-300 mb-6 ${
                dragOver
                  ? 'border-[#C9A96E] bg-[#C9A96E]/5'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <Upload size={24} className="text-white/20 mx-auto mb-2" />
              <p className="text-white/40 text-sm font-['DM_Sans']">
                ลากและวางรูปภาพที่นี่ หรือคลิกเพื่อเลือกไฟล์
              </p>
              <p className="text-white/20 text-xs font-['DM_Sans'] mt-1">รองรับ JPG, PNG, WEBP</p>
            </div>

            {/* Photo Grid */}
            {job.photos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {job.photos.map((photo, i) => (
                  <div key={photo.id} className="group relative">
                    <div className="aspect-square overflow-hidden bg-[#141414]">
                      <img src={photo.url} alt="" className="w-full h-full object-cover" />
                    </div>
                    {/* Caption input */}
                    <input
                      type="text"
                      value={photo.caption || ''}
                      onChange={(e) => updatePhotoCaption(photo.id, e.target.value)}
                      placeholder="Caption..."
                      className="w-full bg-[#141414] border-0 border-t border-white/5 text-white/60 placeholder-white/20 px-2 py-1.5 text-xs font-['DM_Sans'] focus:outline-none focus:bg-[#1a1a1a] transition-colors"
                    />
                    {/* Delete button */}
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-1 right-1 w-6 h-6 bg-black/60 flex items-center justify-center text-white/60 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      <X size={12} />
                    </button>
                    {/* Index */}
                    <div className="absolute top-1 left-1 bg-black/60 text-white/40 text-[10px] font-['DM_Sans'] px-1.5 py-0.5">
                      {i + 1}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border border-white/10 text-white/50 text-sm font-['DM_Sans'] hover:border-white/20 hover:text-white transition-all duration-300"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3 bg-[#C9A96E] text-black text-sm tracking-widest uppercase font-['DM_Sans'] font-medium hover:bg-[#D4B87A] transition-all duration-300"
            >
              <Save size={14} />
              {isNew ? 'บันทึกงานใหม่' : 'บันทึกการแก้ไข'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
