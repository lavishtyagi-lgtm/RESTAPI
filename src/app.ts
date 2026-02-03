import express, { Request, Response } from 'express';
import * as dotenv from 'dotenv';
import type { Projects , Drawings , Layers } from './types';
import { authGuard } from './Auth';
// Initialize environment variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
let projectsData: Projects[] = [
  {
    Id: 1,
    Name: "Skyline Tower",
    Drawings: [],
    Layers: []
  },
]

/**
 * HEALTH CHECK API
 * environment is pulled from .env
 */
app.get('/v1/health',authGuard, (req: Request, res: Response) => {
  res.status(200).json({
    status: 'UP',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});


app.get('/v1/projects',authGuard, (req: Request, res: Response) => {
  res.status(200).json({
    projectsData
  });
});

app.post('/v1/projects',authGuard, (req: Request, res: Response) => {
  const newProject: Projects = req.body;
  projectsData.push(newProject);
  res.status(201).json({
    message: 'Project created successfully',
    project: newProject
  });
})

app.get('/v1/projects/:Id',authGuard, (req: Request, res: Response) => {
  const projectId = parseInt(req.params.Id);
  const name = req.params.Id.toLowerCase();
  const project = projectsData.find(p => (p.Id === projectId) || (p.Name.toLowerCase() === name));
  if (project) {
    res.status(200).json({ project });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

app.put('/v1/projects/:Id',authGuard, (req: Request, res: Response) => {
  const projectId = parseInt(req.params.Id);
  const updatedProject: Projects = req.body;
  const projectIndex = projectsData.findIndex(p => p.Id === projectId);
  if (projectIndex !== -1) {
    projectsData[projectIndex] = updatedProject;
    res.status(200).json({
      message: 'Project updated successfully',
      project: updatedProject
    });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

app.patch('/v1/projects/:Id',authGuard, (req: Request, res: Response) => {
  const projectId = parseInt(req.params.Id);
  const project = projectsData.find(p => p.Id === projectId);
  if (project) {
    Object.assign(project, req.body);
    res.status(200).json({
      message: 'Project patched successfully',
      project
    });
  } else {
    res.status(404).json({ message: 'Project not found' }); 
  }
});

app.delete('/v1/projects/:Id',authGuard, (req: Request, res: Response) => {
  const projectId = parseInt(req.params.Id);
  const ProjectIndex = projectsData.findIndex(p => p.Id === projectId);
  if (ProjectIndex !== -1) {
    projectsData.splice(ProjectIndex, 1);
    res.status(200).json({ message: 'Project deleted successfully' });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});
// Deployment settings
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log('------------------------------------');
  console.log(`🚀 CAD API DEPLOYED LOCALLY`);
  console.log(`📡 URL: http://localhost:${PORT}/health`);
  console.log(`🌍 ENV: ${process.env.NODE_ENV}`);
  console.log('------------------------------------');
});