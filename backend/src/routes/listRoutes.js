const express = require('express');
const { createList, getListsByBoard } = require('../controllers/listController');

const router = express.Router();

router.post('/', createList); // POST /api/lists
router.get('/:boardId', getListsByBoard); // GET /api/lists/:boardId

module.exports = router;
