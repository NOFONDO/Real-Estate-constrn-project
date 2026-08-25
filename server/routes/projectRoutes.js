const express = require('express');
const {
  getProjects, getFeaturedProjects, getProjectBySlug,
  createProject, updateProject, deleteProject,
} = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getProjects);
router.get('/featured', getFeaturedProjects);
router.get('/:slug', getProjectBySlug);

router.post('/', protect, authorize('admin', 'editor'), createProject);
router.put('/:id', protect, authorize('admin', 'editor'), updateProject);
router.delete('/:id', protect, authorize('admin'), deleteProject);

module.exports = router;
