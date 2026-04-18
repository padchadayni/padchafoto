/**
 * PADCHAFOTO - R2 Upload Utility
 * 
 * Helper functions สำหรับ upload รูปภาพไปยัง R2 Bucket
 * ใช้ใน Admin Panel
 */

const WORKER_URL = 'https://padchafoto-r2-upload.padchadayni.workers.dev';

export interface UploadResult {
  success: boolean;
  filename?: string;
  url?: string;
  size?: number;
  error?: string;
}

/**
 * Upload single file to R2
 */
export async function uploadToR2(file: File): Promise<UploadResult> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${WORKER_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.error || 'Upload failed' };
    }

    const data = await response.json();
    return { success: true, ...data };
  } catch (error) {
    return { success: false, error: String(error) };
  }
}

/**
 * Upload multiple files to R2
 */
export async function uploadMultipleToR2(files: File[]): Promise<UploadResult[]> {
  return Promise.all(files.map((file) => uploadToR2(file)));
}

/**
 * List all files in R2 bucket
 */
export async function listR2Files(): Promise<any[]> {
  try {
    const response = await fetch(`${WORKER_URL}/list`);
    if (!response.ok) throw new Error('Failed to list files');
    const data = await response.json();
    return data.files || [];
  } catch (error) {
    console.error('List error:', error);
    return [];
  }
}

/**
 * Delete file from R2
 */
export async function deleteFromR2(key: string): Promise<boolean> {
  try {
    const response = await fetch(`${WORKER_URL}/delete/${key}`, {
      method: 'DELETE',
    });
    return response.ok;
  } catch (error) {
    console.error('Delete error:', error);
    return false;
  }
}

/**
 * Convert file to data URL (for localStorage fallback)
 */
export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Upload file with fallback to localStorage if R2 fails
 */
export async function uploadWithFallback(file: File): Promise<string> {
  // Try R2 first
  const r2Result = await uploadToR2(file);
  if (r2Result.success && r2Result.url) {
    return r2Result.url;
  }

  // Fallback to localStorage (data URL)
  console.warn('R2 upload failed, using localStorage fallback');
  return fileToDataUrl(file);
}

/**
 * Get R2 bucket stats
 */
export async function getR2Stats(): Promise<{
  totalFiles: number;
  totalSize: number;
}> {
  try {
    const files = await listR2Files();
    const totalSize = files.reduce((sum: number, f: any) => sum + (f.size || 0), 0);
    return {
      totalFiles: files.length,
      totalSize,
    };
  } catch (error) {
    return { totalFiles: 0, totalSize: 0 };
  }
}
