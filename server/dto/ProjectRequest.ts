export interface ProjectRequest {
  name: string;
  rollNo?: string;
  section?: string;
  email?: string;
  projectName?: string;
  abstract: string;
  frontendIp: string;
  backendIp?: string;
  backendId: string;
}
