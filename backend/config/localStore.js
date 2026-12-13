import fs from 'node:fs';
import path from 'node:path';

const STORE_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(STORE_DIR, 'store.json');

const DEFAULT_STORE = {
  nextReleaseId: 4,
  releases: [
    {
      id: 1,
      user_id: 1,
      title: 'Midnight Echoes',
      artist_name: 'Arjun Mehta',
      release_type: 'Single',
      genre: 'Pop / Indie',
      release_date: '2026-08-14',
      language: 'English',
      label_name: 'Future Lab Studio',
      composer: '',
      platforms: ['Spotify', 'Apple Music', 'YouTube Music', 'Instagram & TikTok'],
      isrc: 'INFLS2600101',
      upc: '8905526001012',
      streams: 1240000,
      listeners: 62400,
      earnings_inr: 54200,
      stores_count: 108,
      status: 'Live',
      audio_file_name: '',
      artwork_file_name: '',
      drive_folder_id: null,
      drive_folder_url: null,
      drive_audio_url: null,
      drive_artwork_url: null,
      drive_sync_status: 'not_configured',
      created_at: '2026-08-14T10:00:00.000Z',
    },
    {
      id: 2,
      user_id: 1,
      title: 'Neon Rain',
      artist_name: 'Arjun Mehta',
      release_type: 'Single',
      genre: 'Electronic / EDM',
      release_date: '2026-09-22',
      language: 'English',
      label_name: 'Future Lab Studio',
      composer: '',
      platforms: ['Spotify', 'Apple Music', 'YouTube Music', 'Instagram & TikTok'],
      isrc: 'INFLS2600102',
      upc: '8905526001029',
      streams: 840000,
      listeners: 39200,
      earnings_inr: 36810,
      stores_count: 104,
      status: 'Live',
      audio_file_name: '',
      artwork_file_name: '',
      drive_folder_id: null,
      drive_folder_url: null,
      drive_audio_url: null,
      drive_artwork_url: null,
      drive_sync_status: 'not_configured',
      created_at: '2026-09-22T10:00:00.000Z',
    },
    {
      id: 3,
      user_id: 1,
      title: 'Dil Se (Acoustic)',
      artist_name: 'Arjun Mehta',
      release_type: 'EP (2-6 Tracks)',
      genre: 'Acoustic / Singer-Songwriter',
      release_date: '2026-10-18',
      language: 'Hindi',
      label_name: 'Future Lab Studio',
      composer: '',
      platforms: ['Spotify', 'Apple Music', 'YouTube Music', 'JioSaavn'],
      isrc: 'INFLS2600103',
      upc: '8905526001036',
      streams: 520000,
      listeners: 23200,
      earnings_inr: 21550,
      stores_count: 98,
      status: 'Live',
      audio_file_name: '',
      artwork_file_name: '',
      drive_folder_id: null,
      drive_folder_url: null,
      drive_audio_url: null,
      drive_artwork_url: null,
      drive_sync_status: 'not_configured',
      created_at: '2026-10-18T10:00:00.000Z',
    },
  ],
};

export function readStore() {
  fs.mkdirSync(STORE_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2));
    return structuredClone(DEFAULT_STORE);
  }
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

export function writeStore(data) {
  fs.mkdirSync(STORE_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
}
