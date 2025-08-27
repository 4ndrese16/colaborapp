const express = require('express');
const { createList, getListsByBoard, updateList, deleteList } = require('../controllers/listController');

const router = express.Router();

router.post('/', createList); // POST /api/lists
router.get('/:boardId', getListsByBoard); // GET /api/lists/:boardId
router.put('/:id', updateList);
router.delete('/:id', deleteList);

module.exports = router;
