const express = require('express');
const projectController = require('../controllers/projectController');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.post('/', authorize(['ADMIN']), projectController.createProject);
router.get('/', projectController.getAllProjects);
router.get('/:id', projectController.getProjectById);
router.post('/:id/members', authorize(['ADMIN']), projectController.addMember);
router.delete('/:id', authorize(['ADMIN']), projectController.deleteProject);

module.exports = router;
