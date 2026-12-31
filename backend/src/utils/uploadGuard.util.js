import path from 'path';

const ALLOWED_DOC_EXTENSIONS = new Set([
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.csv',
  '.txt',
  '.mp3',
  '.wav',
  '.ogg',
  '.m4a',
  '.webm',
]);

const BLOCKED_EXTENSIONS = new Set([
  '.html',
  '.htm',
  '.svg',
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.jsx',
  '.tsx',
  '.php',
  '.py',
  '.sh',
  '.bat',
  '.cmd',
  '.ps1',
  '.exe',
  '.dll',
  '.msi',
  '.jar',
]);

const ALLOWED_DOC_MIMES = [
  /^application\/pdf$/i,
  /^image\/(jpeg|png|webp|gif)$/i,
  /^audio\//i,
  /^text\/(plain|csv)$/i,
  /^application\/(msword|vnd\.ms-excel|vnd\.openxmlformats-officedocument\.(wordprocessingml\.document|spreadsheetml\.sheet)|octet-stream)$/i,
];

export function safeUploadFilename(originalName, fallback = 'file') {
  const base = path.basename(String(originalName || fallback));
  const clean = base.replace(/\s+/g, '-').replace(/[^\w.\-()]+/g, '');
  return clean || fallback;
}

export function documentFileFilter(_req, file, cb) {
  const ext = path.extname(String(file.originalname || '')).toLowerCase();
  const mime = String(file.mimetype || '').toLowerCase();

  if (BLOCKED_EXTENSIONS.has(ext) || mime.includes('html') || mime.includes('javascript') || mime.includes('svg')) {
    return cb(new Error('Unsupported or unsafe file type'));
  }
  if (ext && !ALLOWED_DOC_EXTENSIONS.has(ext)) {
    return cb(new Error('Allowed file types: PDF, JPG, PNG, WEBP, DOC/DOCX, XLS/XLSX, CSV, TXT, Audio'));
  }
  if (mime && !ALLOWED_DOC_MIMES.some((re) => re.test(mime))) {
    return cb(new Error('Unsupported file MIME type'));
  }
  return cb(null, true);
}
