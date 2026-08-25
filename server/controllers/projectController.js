const asyncHandler = require('express-async-handler');
const Project = require('../models/Project');
const ApiFeatures = require('../utils/apiFeatures');

const getProjects = asyncHandler(async (req, res) => {
  const baseFilter = req.admin ? {} : { published: true };
  const features = new ApiFeatures(Project.find(baseFilter), req.query)
    .search(['title', 'description', 'location'])
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const [projects, total] = await Promise.all([features.query, Project.countDocuments(baseFilter)]);

  res.json({
    success: true,
    count: projects.length,
    total,
    page: features.pagination.page,
    pages: Math.ceil(total / features.pagination.limit),
    data: projects,
  });
});

const getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ published: true, featured: true }).sort('-createdAt').limit(6);
  res.json({ success: true, data: projects });
});

const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({ slug: req.params.slug });
  if (!project || (!project.published && !req.admin)) {
    res.status(404);
    throw new Error('Project not found');
  }
  res.json({ success: true, data: project });
});

const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json({ success: true, data: project });
});

const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  Object.assign(project, req.body);
  await project.save();
  res.json({ success: true, data: project });
});

const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  await project.deleteOne();
  res.json({ success: true, message: 'Project deleted successfully' });
});

module.exports = {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
};
