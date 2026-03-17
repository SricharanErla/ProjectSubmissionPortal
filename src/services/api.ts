export interface Project {
  id: number;
  name: string;
  rollNo?: string;
  section?: string;
  email?: string;
  projectName?: string;
  abstractText: string;
  frontendIp: string;
  backendId: string;
  createdAt: string;
}

export const saveProject = async (projectData: {
  name: string;
  rollNo?: string;
  section?: string;
  email?: string;
  projectName?: string;
  abstract: string;
  frontendIp: string;
  backendId: string;
}) => {
  const response = await fetch('/api/projects', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(projectData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to save project');
  }

  return response.json();
};

export const getProjects = async () => {
  const response = await fetch('/api/projects');
  if (!response.ok) {
    throw new Error('Failed to fetch projects');
  }
  return response.json();
};

export const deleteProject = async (id: number) => {
  const response = await fetch(`/api/projects/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to delete project');
  }

  return response.json();
};
