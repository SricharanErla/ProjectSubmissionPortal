import { ProjectRepository } from '../repository/ProjectRepository';
import { Project } from '../entity/Project';
import { ProjectRequest } from '../dto/ProjectRequest';

export class ProjectService {
  private repository = new ProjectRepository();

  async saveProject(request: ProjectRequest): Promise<Project> {
    const project: Project = {
      name: request.name,
      rollNo: request.rollNo,
      section: request.section,
      email: request.email,
      projectName: request.projectName,
      abstractText: request.abstract,
      frontendIp: request.frontendIp,
      backendIp: request.backendIp,
      backendId: request.backendId
    };
    
    return await this.repository.save(project);
  }

  async getProjects(): Promise<Project[]> {
    return await this.repository.findAll();
  }

  async deleteProject(id: number): Promise<void> {
    await this.repository.deleteById(id);
  }
}
