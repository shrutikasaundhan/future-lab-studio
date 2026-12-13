export function extractFolderId(input) {
  if (!input) return '';
  const trimmed = String(input).trim();
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch) return idParamMatch[1];
  return trimmed;
}

export function extractSheetId(input) {
  if (!input) return '';
  const trimmed = String(input).trim();
  const sheetMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (sheetMatch) return sheetMatch[1];
  return trimmed;
}

export async function getActiveDriveConfig() {
  if (!process.env.GOOGLE_APPS_SCRIPT_URL) {
    return null;
  }

  return {
    enabled: true,
    mode: 'apps_script',
    appsScriptUrl: process.env.GOOGLE_APPS_SCRIPT_URL.trim(),
    sheetId: extractSheetId(process.env.GOOGLE_SHEET_ID || ''),
    sheetName: 'Sheet1',
    folderId: extractFolderId(process.env.GOOGLE_DRIVE_FOLDER_ID || ''),
    folderName: 'My Drive',
    connectedEmail: 'christianbale2809@gmail.com',
  };
}

export async function fetchReleasesFromGoogleSheet(artistEmail = '') {
  const cfg = await getActiveDriveConfig();
  if (!cfg || cfg.mode !== 'apps_script' || !cfg.appsScriptUrl) {
    return null;
  }

  const url = new URL(cfg.appsScriptUrl);
  url.searchParams.set('action', 'list');
  if (cfg.sheetId) url.searchParams.set('sheetId', cfg.sheetId);
  if (artistEmail) url.searchParams.set('artistEmail', artistEmail);

  const res = await fetch(url.toString(), {
    method: 'GET',
    signal: AbortSignal.timeout(12000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.error || !Array.isArray(data.releases)) {
    throw new Error(data?.error || 'Could not read releases from Google Sheet.');
  }
  return data.releases;
}

export async function deleteReleaseFromGoogleSheet(isrc, artistEmail = '') {
  const cfg = await getActiveDriveConfig();
  if (!cfg || cfg.mode !== 'apps_script' || !cfg.appsScriptUrl || !isrc) {
    return;
  }
  await fetch(cfg.appsScriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'delete',
      sheetId: cfg.sheetId || '',
      isrc,
      artistEmail,
    }),
  }).catch(() => {});
}

export async function syncMasterExcelToGoogleDrive(excelBase64) {
  const cfg = await getActiveDriveConfig();
  if (!cfg || cfg.mode !== 'apps_script' || !cfg.appsScriptUrl || !excelBase64) {
    return null;
  }

  const res = await fetch(cfg.appsScriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'sync_master_excel',
      masterFolderName: 'Future Lab Studio - Artist Distributions',
      folderId: cfg.folderId || '',
      sheetId: cfg.sheetId || '',
      masterExcelFile: {
        name: 'Master_Music_Distributions.xlsx',
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        base64: excelBase64,
      },
    }),
  });
  const rawText = await res.text();
  try {
    return JSON.parse(rawText);
  } catch {
    return null;
  }
}

export async function uploadReleaseToGoogleDrive({
  releaseMeta,
  audioFile,
  artworkFile,
}) {
  const cfg = await getActiveDriveConfig();
  if (!cfg || cfg.mode !== 'apps_script' || !cfg.appsScriptUrl) {
    return {
      driveSyncStatus: 'not_configured',
      driveFolderId: null,
      driveFolderUrl: null,
      driveAudioUrl: null,
      driveArtworkUrl: null,
    };
  }

  const payload = {
    action: 'create',
    perArtistFolderMode: true,
    masterFolderName: 'Future Lab Studio - Artist Distributions',
    folderId: cfg.folderId || '',
    sheetId: cfg.sheetId || '',
    releaseMeta,
    audioFile: audioFile?.buffer
      ? {
          name: audioFile.originalname || `${releaseMeta.title}.mp3`,
          mimeType: audioFile.mimetype || 'audio/mpeg',
          base64: audioFile.buffer.toString('base64'),
        }
      : null,
    artworkFile: artworkFile?.buffer
      ? {
          name: artworkFile.originalname || 'cover-art.jpg',
          mimeType: artworkFile.mimetype || 'image/jpeg',
          base64: artworkFile.buffer.toString('base64'),
        }
      : null,
  };

  const res = await fetch(cfg.appsScriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const rawText = await res.text();
  let data = null;
  try {
    data = JSON.parse(rawText);
  } catch {
    const htmlMsg = rawText
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 220);
    throw new Error(htmlMsg || `Apps Script returned non-JSON response (${res.status})`);
  }
  if (!res.ok || !data || data.error) {
    throw new Error(data?.error || `Apps Script Drive/Sheet sync failed (${res.status})`);
  }
  return {
    driveSyncStatus: 'synced',
    driveFolderId: data.folderId || null,
    driveFolderUrl: data.folderUrl || null,
    driveAudioUrl: data.audioUrl || null,
    driveArtworkUrl: data.artworkUrl || null,
  };
}
