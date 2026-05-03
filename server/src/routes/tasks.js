const express = require('express');
const taskController = require('../controllers/taskController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.post('/', taskController.createTask);
router.patch('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.get('/', taskController.getAllTasks);
router.get('/dashboard/stats', taskController.getDashboardStats);

module.exports = router;
