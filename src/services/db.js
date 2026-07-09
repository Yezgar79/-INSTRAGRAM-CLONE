import * as SQLite from 'expo-sqlite';
import { CURRENT_USER } from '../data/mockData';

let _db = null;

async function getDB() {
  if (_db) return _db;
  _db = await SQLite.openDatabaseAsync('instagram.db');
  await _db.execAsync(`
    CREATE TABLE IF NOT EXISTS liked_posts (
      post_id TEXT PRIMARY KEY
    );
    CREATE TABLE IF NOT EXISTS saved_posts (
      post_id TEXT PRIMARY KEY
    );
    CREATE TABLE IF NOT EXISTS user_comments (
      id TEXT PRIMARY KEY,
      post_id TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  return _db;
}

export async function getLikedPostIds() {
  const db = await getDB();
  const rows = await db.getAllAsync('SELECT post_id FROM liked_posts');
  return new Set(rows.map((r) => r.post_id));
}

export async function getSavedPostIds() {
  const db = await getDB();
  const rows = await db.getAllAsync('SELECT post_id FROM saved_posts');
  return new Set(rows.map((r) => r.post_id));
}

export async function setLiked(postId, liked) {
  const db = await getDB();
  if (liked) {
    await db.runAsync('INSERT OR IGNORE INTO liked_posts (post_id) VALUES (?)', postId);
  } else {
    await db.runAsync('DELETE FROM liked_posts WHERE post_id = ?', postId);
  }
}

export async function setSaved(postId, saved) {
  const db = await getDB();
  if (saved) {
    await db.runAsync('INSERT OR IGNORE INTO saved_posts (post_id) VALUES (?)', postId);
  } else {
    await db.runAsync('DELETE FROM saved_posts WHERE post_id = ?', postId);
  }
}

export async function getCommentsForPost(postId) {
  const db = await getDB();
  const rows = await db.getAllAsync(
    'SELECT * FROM user_comments WHERE post_id = ? ORDER BY created_at ASC',
    postId
  );
  return rows.map((r) => ({
    id: r.id,
    user: CURRENT_USER,
    text: r.text,
    likes: 0,
  }));
}

export async function persistComment(postId, comment) {
  const db = await getDB();
  await db.runAsync(
    'INSERT INTO user_comments (id, post_id, text, created_at) VALUES (?, ?, ?, ?)',
    comment.id,
    postId,
    comment.text,
    Date.now()
  );
}
