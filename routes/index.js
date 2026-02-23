import express from 'express';
import usersRouter from './users.js';
import notesRouter from './notes.js';

const router = express.Router();

/**
 * @swagger
 * /:
 *   get:
 *     tags: [Home]
 *     summary: Get home page
 *     description: Returns the home page
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.use('/users', usersRouter);
router.use('/notes', notesRouter);

export default router;
