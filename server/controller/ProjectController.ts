import { Request, Response } from 'express';
import { ProjectService } from '../service/ProjectService';
import { ProjectRequest } from '../dto/ProjectRequest';

export class ProjectController {
  private service = new ProjectService();

  saveProject = async (req: Request, res: Response) => {
    try {
      const request: ProjectRequest = req.body;
      
      // Basic validation
      if (!request.name || !request.abstract || !request.frontendIp || !request.backendId || !request.projectName) {
        return res.status(400).json({ message: "All required fields must be provided" });
      }

      await this.service.saveProject(request);
      res.status(201).json({ message: "Project saved successfully" });
    } catch (error) {
      console.error("Error saving project:", error);
      const errorMessage = error instanceof Error ? error.message : "Internal server error";
      res.status(500).json({ message: errorMessage });
    }
  };

  getProjects = async (req: Request, res: Response) => {
    try {
      const projects = await this.service.getProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };

  deleteProject = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid project ID" });
      }
      await this.service.deleteProject(id);
      res.json({ message: "Project deleted successfully" });
    } catch (error) {
      console.error("Error deleting project:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };
}
