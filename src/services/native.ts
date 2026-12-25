import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Toast } from '@capacitor/toast';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

export const isNative = () => Capacitor.isNativePlatform();
export const platform = () => Capacitor.getPlatform();

export async function hapticLight() {
  try { if (isNative()) await Haptics.impact({ style: ImpactStyle.Light }); } catch { /* noop */ }
}
export async function hapticMedium() {
  try { if (isNative()) await Haptics.impact({ style: ImpactStyle.Medium }); } catch { /* noop */ }
}

export async function showToast(text: string) {
  try {
    if (isNative()) await Toast.show({ text, duration: 'short', position: 'bottom' });
  } catch { /* noop */ }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = String(reader.result || '');
      resolve(res.split(',')[1] || res);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function downloadBlobWeb(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function saveBlobFile(opts: { blob: Blob; filename: string; mimeType: string }): Promise<{ ok: boolean; uri?: string; message: string }> {
  const { blob, filename, mimeType } = opts;
  if (!isNative()) {
    downloadBlobWeb(blob, filename);
    return { ok: true, message: 'downloaded' };
  }
  try {
    const base64 = await blobToBase64(blob);
    // Save to Documents/Waraqa (scoped, reliable) and also attempt share-friendly URI.
    const path = `Waraqa/${filename}`;
    const result = await Filesystem.writeFile({
      path,
      data: base64,
      directory: Directory.Documents,
      recursive: true,
    });
    // Also try to expose via a media-friendly location on Android by writing to External/Documents when available.
    try {
      await Filesystem.writeFile({
        path: `Download/Waraqa/${filename}`,
        data: base64,
        directory: Directory.ExternalStorage,
        recursive: true,
      } as any);
    } catch {
      // ExternalStorage may be restricted on newer Android; Documents path above is the reliable fallback.
    }
    await showToast(`تم الحفظ: ${filename}`);
    return { ok: true, uri: result.uri, message: result.uri };
  } catch (e: any) {
    // Fallback to share if direct save fails
    try {
      const base64 = await blobToBase64(blob);
      const cache = await Filesystem.writeFile({ path: filename, data: base64, directory: Directory.Cache });
      await Share.share({ title: filename, url: cache.uri });
      return { ok: true, uri: cache.uri, message: 'shared' };
    } catch (err: any) {
      return { ok: false, message: err?.message || e?.message || 'save failed' };
    }
  }
}

export async function shareBlobFile(opts: { blob: Blob; filename: string; mimeType: string; title?: string }) {
  const { blob, filename, mimeType, title } = opts;
  if (!isNative()) {
    if ((navigator as any).share && (navigator as any).canShare) {
      const file = new File([blob], filename, { type: mimeType });
      if ((navigator as any).canShare({ files: [file] })) {
        await (navigator as any).share({ files: [file], title: title || filename });
        return { ok: true };
      }
    }
    downloadBlobWeb(blob, filename);
    return { ok: true, fallback: 'download' };
  }
  const base64 = await blobToBase64(blob);
  const cache = await Filesystem.writeFile({ path: filename, data: base64, directory: Directory.Cache, recursive: true });
  await Share.share({ title: title || filename, url: cache.uri, dialogTitle: title || filename });
  return { ok: true, uri: cache.uri };
}

export async function pickImage(): Promise<string | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/svg+xml,image/jpeg,image/webp';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    };
    // cancel case
    input.addEventListener('cancel', () => resolve(null));
    input.click();
  });
}

export function printCurrent() {
  window.print();
}
