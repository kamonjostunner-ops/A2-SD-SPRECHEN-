import { ExamSet } from '../types/exam';
import {
  compositeA2PlanningBoardToJpeg,
  getA2BoardSpec,
} from './osdVisualEngine';

export interface CachedOsdImage {
  dataUrl: string;
  format: 'JPEG' | 'PNG';
  width: number;
  height: number;
}

export const OSD_ASSET_PATHS = {
  sprechenIcon: '/assets/osd/sprechen_icon.png',
  aufgabe1Template: '/assets/osd/aufgabe1_template.png',
} as const;

const imageCache = new Map<string, CachedOsdImage>();
let preloadPromise: Promise<void> | null = null;
const MAX_RASTER_DIM = 1600;

async function loadImageAsDataUrl(url: string): Promise<CachedOsdImage | null> {
  const boardSpec = getA2BoardSpec(url);
  if (boardSpec) {
    try {
      const composited = await compositeA2PlanningBoardToJpeg(boardSpec);
      if (composited) return composited;
    } catch (e) {
      console.warn('A2 planning board compositing fell back to rasterizer', e);
    }
  }

  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    let settled = false;
    const done = (val: CachedOsdImage | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };
    const timer = setTimeout(() => done(null), 6000);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const natW = img.naturalWidth || img.width || 800;
        const natH = img.naturalHeight || img.height || 600;
        const isSvg =
          url.toLowerCase().endsWith('.svg') ||
          url.toLowerCase().startsWith('data:image/svg');
        const scale = isSvg
          ? Math.max(1, MAX_RASTER_DIM / Math.max(natW, natH))
          : Math.min(1, MAX_RASTER_DIM / Math.max(natW, natH));
        const w = Math.max(1, Math.min(MAX_RASTER_DIM, Math.round(natW * scale)));
        const h = Math.max(1, Math.min(MAX_RASTER_DIM, Math.round(natH * scale)));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          done(null);
          return;
        }
        const lower = url.toLowerCase();
        const isTruePng =
          !isSvg && (lower.endsWith('.png') || lower.startsWith('data:image/png'));
        if (!isTruePng) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
        }
        ctx.drawImage(img, 0, 0, w, h);
        const mime = isTruePng ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mime, isTruePng ? undefined : 0.9);
        done({
          dataUrl,
          format: isTruePng ? 'PNG' : 'JPEG',
          width: w,
          height: h,
        });
      } catch {
        done(null);
      }
    };
    img.onerror = () => done(null);
    img.src = url;
  });
}

async function runInBatches<T>(
  items: T[],
  batchSize: number,
  worker: (item: T) => Promise<void>
): Promise<void> {
  for (let i = 0; i < items.length; i += batchSize) {
    const slice = items.slice(i, i + batchSize);
    await Promise.all(slice.map(worker));
  }
}

function parseDataUrlDimensionsSync(dataUrl: string): CachedOsdImage | undefined {
  if (!dataUrl.startsWith('data:image/')) return undefined;
  const isPng = dataUrl.startsWith('data:image/png');
  const isJpeg =
    dataUrl.startsWith('data:image/jpeg') || dataUrl.startsWith('data:image/jpg');
  if (!isPng && !isJpeg) return undefined;

  try {
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return undefined;
    const b64 = dataUrl.slice(commaIdx + 1, commaIdx + 4096);
    const bin = atob(b64);
    if (isPng && bin.length >= 24) {
      const width =
        ((bin.charCodeAt(16) << 24) |
          (bin.charCodeAt(17) << 16) |
          (bin.charCodeAt(18) << 8) |
          bin.charCodeAt(19)) >>>
        0;
      const height =
        ((bin.charCodeAt(20) << 24) |
          (bin.charCodeAt(21) << 16) |
          (bin.charCodeAt(22) << 8) |
          bin.charCodeAt(23)) >>>
        0;
      if (width > 0 && height > 0) {
        return { dataUrl, format: 'PNG', width, height };
      }
    }
    if (isJpeg && bin.length >= 10) {
      let i = 2;
      while (i + 8 < bin.length) {
        if (bin.charCodeAt(i) !== 0xff) {
          i++;
          continue;
        }
        const marker = bin.charCodeAt(i + 1);
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          const height = (bin.charCodeAt(i + 5) << 8) | bin.charCodeAt(i + 6);
          const width = (bin.charCodeAt(i + 7) << 8) | bin.charCodeAt(i + 8);
          if (width > 0 && height > 0) {
            return { dataUrl, format: 'JPEG', width, height };
          }
          break;
        }
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01) {
          i += 2;
          continue;
        }
        const len = (bin.charCodeAt(i + 2) << 8) | bin.charCodeAt(i + 3);
        if (len < 2) break;
        i += 2 + len;
      }
    }
    // Safe 4:3 default fallback if SOF header sits deeper in metadata
    return {
      dataUrl,
      format: isPng ? 'PNG' : 'JPEG',
      width: 800,
      height: 600,
    };
  } catch {
    return undefined;
  }
}

export function preloadOsdImages(): Promise<void> {
  if (preloadPromise) return preloadPromise;
  const urls = Array.from(new Set(Object.values(OSD_ASSET_PATHS))).filter(
    (u) => Boolean(u) && !imageCache.has(u)
  );
  preloadPromise = runInBatches(urls, 4, async (url) => {
    if (imageCache.has(url)) return;
    const loaded = await loadImageAsDataUrl(url);
    if (loaded) {
      imageCache.set(url, loaded);
    }
  });
  return preloadPromise;
}

export async function preloadSingleOsdImage(url: string): Promise<CachedOsdImage | null> {
  if (!url) return null;
  const existing = imageCache.get(url);
  if (existing) return existing;
  const loaded = await loadImageAsDataUrl(url);
  if (loaded) {
    imageCache.set(url, loaded);
    return loaded;
  }
  if (url.startsWith('data:image/')) {
    const parsed = parseDataUrlDimensionsSync(url);
    if (parsed) {
      imageCache.set(url, parsed);
      return parsed;
    }
  }
  return null;
}

export async function preloadExamSetImages(exam: ExamSet): Promise<void> {
  const urls: string[] = [];
  exam.sprechenTeile.forEach((teil) => {
    teil.images?.forEach((im) => {
      if (im.imageUrl && !imageCache.has(im.imageUrl)) {
        urls.push(im.imageUrl);
      }
    });
  });
  if (urls.length === 0) return;
  await runInBatches(urls, 8, async (u) => {
    await preloadSingleOsdImage(u);
  });
}

export async function ensureExamImagesReady(examSets: ExamSet[]): Promise<void> {
  const needed = new Set<string>([
    OSD_ASSET_PATHS.sprechenIcon,
    OSD_ASSET_PATHS.aufgabe1Template,
  ]);
  examSets.forEach((exam) => {
    exam.sprechenTeile.forEach((teil) => {
      teil.images?.forEach((im) => {
        if (im.imageUrl) needed.add(im.imageUrl);
      });
    });
  });
  const missing = Array.from(needed).filter((u) => u && !imageCache.has(u));
  if (missing.length > 0) {
    await runInBatches(missing, 10, async (u) => {
      await preloadSingleOsdImage(u);
    });
  }
}

export function getCachedOsdImage(url: string): CachedOsdImage | undefined {
  const cached = imageCache.get(url);
  if (cached) return cached;
  if (url.startsWith('data:image/')) {
    const parsed = parseDataUrlDimensionsSync(url);
    if (parsed) {
      imageCache.set(url, parsed);
      return parsed;
    }
  }
  return undefined;
}

export function getExportImageSrc(url: string): string {
  const cached = imageCache.get(url);
  if (cached) return cached.dataUrl;
  if (url.startsWith('data:image/')) return url;
  if (typeof window !== 'undefined' && window.location?.origin && url.startsWith('/')) {
    return `${window.location.origin}${url}`;
  }
  return url;
}
