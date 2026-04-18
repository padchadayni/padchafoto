// PADCHAFOTO - Portfolio Data Management
// Uses localStorage for client-side data persistence (Cloudflare Pages compatible)

export type PhotoCategory = 'wedding' | 'ordination' | 'ceremony' | 'portrait';

export interface Photo {
  id: string;
  url: string;
  caption?: string;
}

export interface PortfolioJob {
  id: string;
  title: string;
  clientName: string;
  category: PhotoCategory;
  date: string;
  coverPhoto: string;
  photos: Photo[];
  description?: string;
}

export interface PortfolioData {
  jobs: PortfolioJob[];
  lastUpdated: string;
}

const STORAGE_KEY = 'padchafoto_portfolio';

export const CATEGORY_LABELS: Record<PhotoCategory, string> = {
  wedding: 'งานแต่งงาน',
  ordination: 'งานบวช',
  ceremony: 'งานพิธี',
  portrait: 'ถ่ายภาพบุคคล',
};

export const CATEGORY_ICONS: Record<PhotoCategory, string> = {
  wedding: '💍',
  ordination: '🙏',
  ceremony: '🎊',
  portrait: '📸',
};

// Default sample data
const DEFAULT_DATA: PortfolioData = {
  lastUpdated: new Date().toISOString(),
  jobs: [
    {
      id: 'wedding-001',
      title: 'งานแต่งงาน คุณอ้อม & คุณเอก',
      clientName: 'คุณอ้อม & คุณเอก',
      category: 'wedding',
      date: '2024-12-15',
      coverPhoto: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-wedding-ZFHPvxpvFYwvzLBoUXfRyN.webp',
      description: 'งานแต่งงานสวยงามในสไตล์ไทยประเพณี ณ บุรีรัมย์',
      photos: [
        { id: 'p1', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-wedding-ZFHPvxpvFYwvzLBoUXfRyN.webp', caption: 'คู่บ่าวสาวในชุดไทย' },
        { id: 'p2', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-wedding-1-QiaCxqQbukugBr5Z3LagqS.webp', caption: 'พิธีหมั้น' },
        { id: 'p3', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-ceremony-1-7crcCJdxjmt5yWzQDCMScA.webp', caption: 'ครอบครัวทั้งสองฝ่าย' },
      ],
    },
    {
      id: 'wedding-002',
      title: 'งานแต่งงาน คุณนุ่น & คุณบิ๊ก',
      clientName: 'คุณนุ่น & คุณบิ๊ก',
      category: 'wedding',
      date: '2025-01-20',
      coverPhoto: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-wedding-1-QiaCxqQbukugBr5Z3LagqS.webp',
      description: 'งานแต่งงานสไตล์โมเดิร์น',
      photos: [
        { id: 'p1', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-wedding-1-QiaCxqQbukugBr5Z3LagqS.webp', caption: 'คู่บ่าวสาว' },
        { id: 'p2', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-wedding-ZFHPvxpvFYwvzLBoUXfRyN.webp', caption: 'บรรยากาศงาน' },
      ],
    },
    {
      id: 'ordination-001',
      title: 'งานบวช คุณต้น',
      clientName: 'คุณต้น',
      category: 'ordination',
      date: '2025-02-10',
      coverPhoto: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-monk-W7y43xM2rkYRGp68kQXdeq.webp',
      description: 'พิธีบวชนาคอย่างสวยงาม',
      photos: [
        { id: 'p1', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/hero-monk-W7y43xM2rkYRGp68kQXdeq.webp', caption: 'พระนวกะ' },
      ],
    },
    {
      id: 'ceremony-001',
      title: 'งานพิธีครบรอบ 50 ปี ตระกูลสุขใจ',
      clientName: 'ตระกูลสุขใจ',
      category: 'ceremony',
      date: '2025-03-05',
      coverPhoto: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-ceremony-1-7crcCJdxjmt5yWzQDCMScA.webp',
      description: 'งานฉลองครบรอบ 50 ปีของครอบครัว',
      photos: [
        { id: 'p1', url: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663572978140/9KxdU7q9aLPhCTpTbsJpzt/portfolio-ceremony-1-7crcCJdxjmt5yWzQDCMScA.webp', caption: 'ครอบครัว' },
      ],
    },
  ],
};

export function getPortfolioData(): PortfolioData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as PortfolioData;
    }
  } catch {
    // ignore parse errors
  }
  return DEFAULT_DATA;
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    data.lastUpdated = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export function addJob(job: PortfolioJob): void {
  const data = getPortfolioData();
  data.jobs.unshift(job);
  savePortfolioData(data);
}

export function updateJob(updatedJob: PortfolioJob): void {
  const data = getPortfolioData();
  const idx = data.jobs.findIndex((j) => j.id === updatedJob.id);
  if (idx !== -1) {
    data.jobs[idx] = updatedJob;
    savePortfolioData(data);
  }
}

export function deleteJob(jobId: string): void {
  const data = getPortfolioData();
  data.jobs = data.jobs.filter((j) => j.id !== jobId);
  savePortfolioData(data);
}

export function getJobById(jobId: string): PortfolioJob | undefined {
  const data = getPortfolioData();
  return data.jobs.find((j) => j.id === jobId);
}

export function getJobsByCategory(category: PhotoCategory): PortfolioJob[] {
  const data = getPortfolioData();
  return data.jobs.filter((j) => j.category === category);
}

export function generateId(): string {
  return `job-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// Convert file to base64 data URL for localStorage storage
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
