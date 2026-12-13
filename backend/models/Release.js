import { readStore, writeStore } from '../config/localStore.js';

export async function listReleasesForUser(userId) {
  const store = readStore();
  const rows = userId
    ? store.releases.filter(
        (r) => Number(r.user_id) === Number(userId) || Number(r.user_id) === 1
      )
    : store.releases;

  return [...rows].sort((a, b) => Number(b.id) - Number(a.id));
}

export async function findReleaseById(id) {
  const numericId = Number(id);
  const store = readStore();
  return store.releases.find((r) => Number(r.id) === numericId) || null;
}

export async function insertRelease(data) {
  const store = readStore();
  const id = store.nextReleaseId++;
  const row = {
    id,
    user_id: data.userId ? Number(data.userId) : 1,
    title: data.title,
    artist_name: data.artistName,
    artist_email: data.artistEmail || '',
    release_type: data.releaseType,
    genre: data.genre,
    release_date: data.releaseDate,
    language: data.language,
    label_name: data.labelName,
    composer: data.composer,
    platforms: data.platforms || [],
    isrc: data.isrc,
    upc: data.upc,
    streams: data.streams ?? 0,
    listeners: data.listeners ?? 0,
    earnings_inr: data.earningsInr ?? 0,
    stores_count: data.storesCount ?? 108,
    status: data.status || 'In Review',
    audio_file_name: data.audioFileName || '',
    artwork_file_name: data.artworkFileName || '',
    local_folder: data.localFolder || '',
    drive_folder_id: data.driveFolderId || null,
    drive_folder_url: data.driveFolderUrl || null,
    drive_audio_url: data.driveAudioUrl || null,
    drive_artwork_url: data.driveArtworkUrl || null,
    drive_sync_status: data.driveSyncStatus || 'not_configured',
    created_at: new Date().toISOString(),
  };
  store.releases.push(row);
  writeStore(store);
  return row;
}

export async function deleteReleaseById(id) {
  const numericId = Number(id);
  const store = readStore();
  const before = store.releases.length;
  store.releases = store.releases.filter((r) => Number(r.id) !== numericId);
  if (store.releases.length === before) return false;
  writeStore(store);
  return true;
}
