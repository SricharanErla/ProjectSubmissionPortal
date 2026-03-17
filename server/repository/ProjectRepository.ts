import pool from '../db';
import { Project } from '../entity/Project';

export class ProjectRepository {
  async save(project: Project): Promise<Project> {
    const query = `
      INSERT INTO projects (name, roll_no, section, email, project_name, abstract_text, frontend_ip, backend_ip, backend_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id
    `;
    
    const values = [
      project.name,
      project.rollNo,
      project.section,
      project.email,
      project.projectName,
      project.abstractText,
      project.frontendIp,
      project.backendIp,
      project.backendId
    ];
    
    const result = await pool.query(query, values);
    
    return {
      ...project,
      id: result.rows[0].id
    };
  }

  async findAll(): Promise<Project[]> {
    const query = `
      SELECT 
        id, 
        name, 
        roll_no as "rollNo", 
        section, 
        email, 
        project_name as "projectName", 
        abstract_text as "abstractText", 
        frontend_ip as "frontendIp", 
        backend_ip as "backendIp", 
        backend_id as "backendId",
        created_at as "createdAt"
      FROM projects
      ORDER BY created_at DESC, id DESC
    `;
    const result = await pool.query(query);
    return result.rows as Project[];
  }

  async deleteById(id: number): Promise<void> {
    const query = 'DELETE FROM projects WHERE id = $1';
    await pool.query(query, [id]);
  }
}
