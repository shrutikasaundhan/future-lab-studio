import fs from 'node:fs';
import path from 'node:path';
import * as XLSX from 'xlsx';

export const VAULT_DIR = path.resolve(process.cwd(), 'Artist_Distributions');
export const EXCEL_PATH = path.join(VAULT_DIR, 'Artist_Distributions.xlsx');

function sanitizeSegment(value, fallback = 'item') {
  const cleaned = String(value || '')
    .replace(/[<>:"/\\|?*]+/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || fallback;
}

export function ensureVaultDir() {
  fs.mkdirSync(VAULT_DIR, { recursive: true });
}

export function saveReleaseToLocalVault({ release, audioFile, artworkFile }) {
  ensureVaultDir();

  const artistKey = sanitizeSegment(
    release.artist_email || release.artistEmail || release.artist_name || release.artistName || 'artist'
  );
  const artistDir = path.join(VAULT_DIR, artistKey);
  const audioDir = path.join(artistDir, 'Audio_Files');
  const coverDir = path.join(artistDir, 'Cover_Images');
  fs.mkdirSync(audioDir, { recursive: true });
  fs.mkdirSync(coverDir, { recursive: true });

  const filePrefix = sanitizeSegment(`${release.isrc || 'REL'}_${release.title}`);
  let audioSavedPath = '';
  let artworkSavedPath = '';

  if (audioFile?.buffer) {
    const audioName = sanitizeSegment(audioFile.originalname || `${release.title}.mp3`, 'track.mp3');
    const finalAudioName = `${filePrefix}_${audioName}`;
    fs.writeFileSync(path.join(audioDir, finalAudioName), audioFile.buffer);
    audioSavedPath = path.join('Artist_Distributions', artistKey, 'Audio_Files', finalAudioName);
  }

  if (artworkFile?.buffer) {
    const artName = sanitizeSegment(artworkFile.originalname || 'cover-art.jpg', 'cover-art.jpg');
    const finalArtName = `${filePrefix}_${artName}`;
    fs.writeFileSync(path.join(coverDir, finalArtName), artworkFile.buffer);
    artworkSavedPath = path.join('Artist_Distributions', artistKey, 'Cover_Images', finalArtName);
  }

  return {
    localFolder: path.join('Artist_Distributions', artistKey),
    audioSavedPath,
    artworkSavedPath,
  };
}

export function writeExcelWorkbook(releases) {
  ensureVaultDir();

  const sorted = [...(releases || [])].sort((a, b) =>
    String(a.artist_email ?? a.artistEmail ?? '').localeCompare(
      String(b.artist_email ?? b.artistEmail ?? '')
    )
  );

  const rows = sorted.map((r) => ({
    ID: r.id,
    ISRC: r.isrc || '',
    UPC: r.upc || '',
    Title: r.title || '',
    'Artist Name': r.artist_name ?? r.artistName ?? '',
    'Artist Email': r.artist_email ?? r.artistEmail ?? '',
    Format: r.release_type ?? r.releaseType ?? 'Single',
    Genre: r.genre || '',
    Language: r.language || 'English',
    'Release Date': r.release_date ?? r.releaseDate ?? '',
    Label: r.label_name ?? r.labelName ?? 'Future Lab Studio',
    Composer: r.composer || '',
    Platforms: Array.isArray(r.platforms) ? r.platforms.join(', ') : r.platforms || '',
    Streams: Number(r.streams || 0),
    Listeners: Number(r.listeners || 0),
    'Earnings (INR)': Number(r.earnings_inr ?? r.earningsInr ?? 0),
    DSPs: Number(r.stores_count ?? r.storesCount ?? 108),
    Status: r.status || 'In Review',
    'Local Folder': r.local_folder ?? r.localFolder ?? '',
    'Audio File': r.audio_file_name ?? r.audioFileName ?? '',
    'Artwork File': r.artwork_file_name ?? r.artworkFileName ?? '',
    'Google Drive Folder URL': r.drive_folder_url ?? r.driveFolderUrl ?? '',
    'Google Drive Audio Link': r.drive_audio_url ?? r.driveAudioUrl ?? '',
    'Google Drive Artwork Link': r.drive_artwork_url ?? r.driveArtworkUrl ?? '',
    'Created At': r.created_at ?? r.createdAt ?? '',
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 6 },
    { wch: 15 },
    { wch: 16 },
    { wch: 24 },
    { wch: 20 },
    { wch: 26 },
    { wch: 16 },
    { wch: 20 },
    { wch: 12 },
    { wch: 14 },
    { wch: 18 },
    { wch: 20 },
    { wch: 36 },
    { wch: 12 },
    { wch: 12 },
    { wch: 15 },
    { wch: 8 },
    { wch: 12 },
    { wch: 24 },
    { wch: 24 },
    { wch: 24 },
    { wch: 45 },
    { wch: 45 },
    { wch: 45 },
    { wch: 24 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'All Music Distributions');
  XLSX.writeFile(workbook, EXCEL_PATH);

  return EXCEL_PATH;
}

export function getMasterExcelBase64(releases) {
  const excelPath = writeExcelWorkbook(releases);
  return fs.readFileSync(excelPath).toString('base64');
}
