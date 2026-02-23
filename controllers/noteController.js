import Note from '../models/Note.js';

export const createNote = async (req, res) => {
  try {
    const note = await Note.createNote(req.body);
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const { category } = req.query;
    let notes;

    if (category) {
      notes = await Note.getNotesByCategory(category);
    } else {
      notes = await Note.getAllNotes();
    }

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getNotesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const notes = await Note.getNotesByCategory(category);
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const updateNote = async (req, res) => {
  console.log("Entry into the updateNote");
  
  try {
    const { id: noteId } = req.params;
    const note = await Note.updateNote(noteId, req.body);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteNote = async (req, res) => {
  console.log("Entry into the deleteNote");

  try {
    const { id: noteId } = req.params;
    await Note.deleteNode(noteId);
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
