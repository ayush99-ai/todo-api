const express = require('express');

const {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  searchTask,
  deleteCompletedTasks
} = require('../controllers/taskController');

const router = express.Router();
router.post('/', createTask);
router.get('/', getAllTasks);
router.get('/search', searchTask);
router.get('/:id', getSingleTask);
router.put('/:id', updateTask);
router.patch('/:id', updateTaskStatus);
router.delete('/:id', deleteTask);
router.delete('/completed/all', deleteCompletedTasks);
module.exports = router;