import {
  deleteReleaseById,
  findReleaseById,
  insertRelease,
  listReleasesForUser,
} from '../models/Release.js';
import {
  deleteReleaseFromGoogleSheet,
  fetchReleasesFromGoogleSheet,
  getActiveDriveConfig,
  syncMasterExcelToGoogleDrive,
  uploadReleaseToGoogleDrive,
} from '../services/googleDrive.js';
import {
  getMasterExcelBase64,
  saveReleaseToLocalVault,
  writeExcelWorkbook,
} from '../services/distributionVault.js';

function generateIsrc() {
  const num = Math.floor(10000 + Math.random() * 89999);
  return `INFLS26${num}`;
}

function generateUpc() {
  const num = Math.floor(100000000 + Math.random() * 899999999);
  return `8905${num}`;
}

function parsePlatforms(input) {
  if (Array.isArray(input)) return input;
  if (typeof input === 'string' && input.trim()) {
    try {
      const parsed = JSON.parse(input);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return input
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return ['Spotify', 'Apple Music', 'YouTube Music', 'Instagram & TikTok'];
}

function formatRelease(row) {
  return {
    id: row.id,
    userId: row.user_id || null,
    title: row.title,
    artistName: row.artist_name,
    artistEmail: row.artist_email || '',
    releaseType: row.release_type,
    genre: row.genre,
    releaseDate: row.release_date,
    language: row.language || 'English',
    labelName: row.label_name || 'Future Lab Studio',
    composer: row.composer || '',
    platforms: Array.isArray(row.platforms) ? row.platforms : parsePlatforms(row.platforms),
    isrc: row.isrc,
    upc: row.upc,
    streams: Number(row.streams || 0),
    listeners: Number(row.listeners || 0),
    earningsInr: Number(row.earnings_inr || 0),
    storesCount: Number(row.stores_count || 108),
    status: row.status || 'In Review',
    audioFileName: row.audio_file_name || '',
    artworkFileName: row.artwork_file_name || '',
    driveFolderId: row.drive_folder_id || null,
    driveFolderUrl: row.drive_folder_url || null,
    driveAudioUrl: row.drive_audio_url || null,
    driveArtworkUrl: row.drive_artwork_url || null,
    driveSyncStatus: row.drive_sync_status || 'not_configured',
    localFolder: row.local_folder || '',
    createdAt: row.created_at,
  };
}

async function getUserScopedReleases(user) {
  const userEmail = String(user?.email || '').trim().toLowerCase();
  const matchesUser = (r) => {
    const rowEmail = String(r.artist_email || '').trim().toLowerCase();
    if (rowEmail) return rowEmail === userEmail;
    return Number(r.user_id) === Number(user.id);
  };

  const cfg = await getActiveDriveConfig();
  let source = 'local';
  let rows = [];

  if (cfg && cfg.mode === 'apps_script' && cfg.appsScriptUrl) {
    try {
      const sheetRows = await fetchReleasesFromGoogleSheet(userEmail);
      if (Array.isArray(sheetRows)) {
        source = 'google-sheet';
        const localRows = await listReleasesForUser(null);
        const localByIsrc = new Map(localRows.map((r) => [r.isrc, r]));

        rows = sheetRows
          .filter((s) => String(s.artistEmail || '').trim().toLowerCase() === userEmail)
          .map((s, idx) => {
            const localMatch = localByIsrc.get(s.isrc);
            return {
              id: localMatch?.id || Number(s.id) || idx + 1,
              user_id: user.id,
              title: s.title || '',
              artist_name: s.artistName || '',
              artist_email: s.artistEmail || '',
              release_type: s.releaseType || 'Single',
              genre: s.genre || 'Pop / Indie',
              release_date: s.releaseDate || '',
              language: s.language || 'English',
              label_name: s.labelName || 'Future Lab Studio',
              composer: s.composer || '',
              platforms: parsePlatforms(s.platforms),
              isrc: s.isrc || '',
              upc: s.upc || '',
              streams: Number(s.streams || 0),
              listeners: Number(s.listeners || 0),
              earnings_inr: Number(s.earningsInr || 0),
              stores_count: Number(s.storesCount || 108),
              status: s.status || 'In Review',
              audio_file_name: s.audioFileName || '',
              artwork_file_name: s.artworkFileName || '',
              drive_folder_url: s.driveFolderUrl || localMatch?.drive_folder_url || null,
              drive_audio_url: s.audioUrl || localMatch?.drive_audio_url || null,
              drive_artwork_url: s.artworkUrl || localMatch?.drive_artwork_url || null,
              drive_sync_status: s.driveFolderUrl ? 'synced' : localMatch?.drive_sync_status || 'synced',
              local_folder: localMatch?.local_folder || '',
              created_at: s.createdAt || new Date().toISOString(),
            };
          });

        // Include locally submitted releases for this user if Apps Script sync failed before writing to Sheet
        const sheetIsrcs = new Set(rows.map((r) => r.isrc));
        const unsyncedLocal = localRows.filter(
          (r) => matchesUser(r) && Boolean(r.local_folder) && !r.drive_folder_url && !sheetIsrcs.has(r.isrc)
        );
        rows = [...unsyncedLocal, ...rows];
      }
    } catch (sheetErr) {
      console.error('Google Sheet read fallback:', sheetErr.message);
    }
  }

  if (source !== 'google-sheet') {
    const allLocal = await listReleasesForUser(null);
    rows = allLocal.filter(matchesUser);
  }

  return { source, rows };
}

export async function getReleases(req, res) {
  try {
    const { source, rows } = await getUserScopedReleases(req.user);

    const totals = rows.reduce(
      (acc, r) => {
        acc.totalStreams += Number(r.streams || 0);
        acc.totalListeners += Number(r.listeners || 0);
        acc.totalEarningsInr += Number(r.earnings_inr || 0);
        return acc;
      },
      { totalStreams: 0, totalListeners: 0, totalEarningsInr: 0 }
    );

    return res.json({
      source,
      ...totals,
      releases: rows.map(formatRelease),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to fetch releases.' });
  }
}

export async function createRelease(req, res) {
  try {
    const {
      title,
      artistName,
      releaseType,
      genre,
      releaseDate,
      language,
      labelName,
      composer,
      platforms,
    } = req.body || {};

    if (!title || !artistName) {
      return res.status(400).json({ error: 'Release title and primary artist are required.' });
    }

    const audioFile = req.files?.audioFile?.[0] || null;
    const artworkFile = req.files?.artworkFile?.[0] || null;
    const isrc = generateIsrc();
    const upc = generateUpc();
    const cleanDate = releaseDate || new Date().toISOString().slice(0, 10);
    const parsedPlatforms = parsePlatforms(platforms);
    // Bind release strictly to the authenticated user's email so each user has their own isolated dashboard
    const resolvedEmail = String(req.user.email).trim().toLowerCase();

    let driveResult = {
      driveSyncStatus: 'not_configured',
      driveFolderId: null,
      driveFolderUrl: null,
      driveAudioUrl: null,
      driveArtworkUrl: null,
    };

    try {
      driveResult = await uploadReleaseToGoogleDrive({
        releaseMeta: {
          title: String(title).trim(),
          artistName: String(artistName).trim(),
          artistEmail: resolvedEmail,
          releaseType: String(releaseType || 'Single'),
          genre: String(genre || 'Pop / Indie'),
          language: String(language || 'English'),
          releaseDate: cleanDate,
          labelName: String(labelName || 'Future Lab Studio'),
          composer: String(composer || ''),
          platforms: parsedPlatforms,
          isrc,
          upc,
          streams: 0,
          listeners: 0,
          earningsInr: 0,
          storesCount: 108,
          status: 'In Review',
          audioFileName: audioFile?.originalname || '',
          artworkFileName: artworkFile?.originalname || '',
        },
        audioFile,
        artworkFile,
      });
    } catch (driveErr) {
      console.error('Google Drive/Sheet upload warning:', driveErr.message);
      driveResult = {
        ...driveResult,
        driveSyncStatus: 'error',
      };
    }

    const releasePayload = {
      userId: req.user.id,
      title: String(title).trim(),
      artistName: String(artistName).trim(),
      artistEmail: resolvedEmail,
      releaseType: String(releaseType || 'Single'),
      genre: String(genre || 'Pop / Indie'),
      releaseDate: cleanDate,
      language: String(language || 'English'),
      labelName: String(labelName || 'Future Lab Studio'),
      composer: String(composer || ''),
      platforms: parsedPlatforms,
      isrc,
      upc,
      streams: 0,
      listeners: 0,
      earningsInr: 0,
      storesCount: 108,
      status: 'In Review',
      audioFileName: audioFile?.originalname || '',
      artworkFileName: artworkFile?.originalname || '',
      ...driveResult,
    };

    const vaultInfo = saveReleaseToLocalVault({
      release: releasePayload,
      audioFile,
      artworkFile,
    });

    const created = await insertRelease({
      ...releasePayload,
      localFolder: vaultInfo.localFolder,
    });

    const allRows = await listReleasesForUser(null);
    const excelBase64 = getMasterExcelBase64(allRows);
    await syncMasterExcelToGoogleDrive(excelBase64).catch(() => {});

    return res.status(201).json({ release: formatRelease(created) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to create release.' });
  }
}

export async function deleteRelease(req, res) {
  try {
    const existing = await findReleaseById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Release not found.' });
    }
    const rowEmail = String(existing.artist_email || '').trim().toLowerCase();
    const userEmail = String(req.user.email || '').trim().toLowerCase();
    if (rowEmail && rowEmail !== userEmail) {
      return res.status(403).json({ error: 'Not authorized to delete this release.' });
    }

    await deleteReleaseById(req.params.id);
    await deleteReleaseFromGoogleSheet(existing.isrc, rowEmail || userEmail);
    const allRows = await listReleasesForUser(null);
    const excelBase64 = getMasterExcelBase64(allRows);
    await syncMasterExcelToGoogleDrive(excelBase64).catch(() => {});
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Invalid release ID.' });
  }
}
