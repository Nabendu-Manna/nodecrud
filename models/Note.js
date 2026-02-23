import console from 'console';
import pool from '../config/db.js';
import { randomUUID } from 'crypto';

const VALID_CATEGORIES = ['work', 'personal', 'study', 'other'];

class Note {
  static async createNote(noteData) {
    try {
      const id = randomUUID();
      const { title, content, category } = noteData;

      if (category && !VALID_CATEGORIES.includes(category)) {
        throw new Error(`Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`);
      }

      console.log(id, title, content, category);

      const query = `
      INSERT INTO notes (id, title, content, category)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;

      const result = await pool.query(query, [id, title, content, category]);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  }

  static async getAllNotes() {
    const query = 'SELECT * FROM notes ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async getNotesByCategory(category) {
    if (!VALID_CATEGORIES.includes(category)) {
      throw new Error(`Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`);
    }
    const query = 'SELECT * FROM notes WHERE category = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [category]);
    return result.rows;
  }

  static async updateNote(id, noteData) {
    console.log("Entry to update note with ID", id);
    const { title, content, category } = noteData;

    if (!title) {
      throw new Error('Title is required');
    }

    if (!content) {
      throw new Error('Content is required');
    }

    if (!category) {
      throw new Error('Category is required');
    } else if (!VALID_CATEGORIES.includes(category)) {
      throw new Error(`Invalid category. Must be one of: ${VALID_CATEGORIES.join(', ')}`);
    }

    const query = `
      UPDATE notes 
      SET title = $1, content = $2, category = $3, updated_at = now()
      WHERE id = $4
      RETURNING *;
    `;

    const result = await pool.query(query, [title, content, category, id]);

    if (result.rows.length === 0) {
      throw new Error('Note not found');
    }

    return result.rows[0];
  }

  static async deleteNode(id) {
    const query = `
      DELETE FROM public.notes
      WHERE id = $1;
    `;
    pool.query(query, [id]);
  }
}

export default Note;
