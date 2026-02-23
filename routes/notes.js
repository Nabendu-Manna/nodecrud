import express from 'express';
import { createNote, getNotes, getNotesByCategory, updateNote, deleteNote } from '../controllers/noteController.js';

const router = express.Router();

/**
 * @swagger
 * /notes:
 *   get:
 *     tags: [Notes]
 *     summary: Get all notes or filter by category
 *     description: Retrieve all notes from the database or filter by category using query parameter
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [work, personal, study, other]
 *         description: Filter notes by category
 *     responses:
 *       200:
 *         description: List of notes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Note'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   post:
 *     tags: [Notes]
 *     summary: Create a new note
 *     description: Add a new note to the database
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [work, personal, study, other]
 *     responses:
 *       201:
 *         description: Note created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', getNotes);

/**
 * @swagger
 * components:
 *   schemas:
 *     Note:
 *       type: object
 *       required:
 *         - id
 *         - title
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the note
 *         title:
 *           type: string
 *           description: The title of the note
 *         content:
 *           type: string
 *           description: The content of the note
 *         category:
 *           type: string
 *           enum: [work, personal, study, other]
 *           description: The category of the note
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: The date the note was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: The date the note was last updated
 *       example:
 *         id: 1
 *         title: "Meeting Notes"
 *         content: "Discussed project timeline and deliverables"
 *         category: "work"
 *         createdAt: "2023-01-01T00:00:00.000Z"
 *         updatedAt: "2023-01-01T00:00:00.000Z"
 *     Error:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: Error message
 *       example:
 *         message: "Internal server error"
 */
router.post('/', createNote);

/**
 * @swagger
 * /notes/{id}:
 *   put:
 *     tags: [Notes]
 *     summary: Update a note
 *     description: Update an existing note by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Note ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [work, personal, study, other]
 *     responses:
 *       200:
 *         description: Note updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *   delete:
 *     tags: [Notes]
 *     summary: Delete a note
 *     description: Delete a note by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Note ID
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put("/:id", updateNote);

 /**
 * @swagger
 * /notes/{id}:
 *   delete:
 *     tags: [Notes]
 *     summary: Delete a note
 *     description: Delete a note by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Note ID
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */ 
router.delete("/:id", deleteNote);

/**
 * @swagger
 * /notes/category/{category}:
 *   get:
 *     tags: [Notes]
 *     summary: Get notes by category
 *     description: Retrieve notes filtered by category
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *           enum: [work, personal, study, other]
 *         description: Category to filter by
 *     responses:
 *       200:
 *         description: List of notes in the category
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Note'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:category', getNotesByCategory);

export default router;
