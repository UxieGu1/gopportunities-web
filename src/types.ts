export type UserType = "candidate" | "company";

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
  avatar?: string;
}

export type JobType = "Full-time" | "Part-time" | "Contract" | "Freelance";
export type JobStatus = "open" | "paused" | "closed";

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  location: string;
  isRemote: boolean;
  salary: string;
  jobType: JobType;
  postedAt: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  skills: string[];
  status: JobStatus;
  applicantCount: number;
}

export type AppStatus = "applied" | "reviewing" | "interview" | "rejected" | "hired";

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyLogo: string;
  location: string;
  salary: string;
  status: AppStatus;
  appliedAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  avatar: string;
  about: string;
  skills: string[];
  linkedinUrl: string;
  portfolioUrl: string;
  resumeFilename?: string;
  resumeUploadedAt?: string;
  applicationId?: string;
  applicationStatus?: AppStatus;
  appliedAt?: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  website: string;
  location: string;
  industry: string;
  employeeCount: string;
}

export type Page =
  | "login"
  | "register"
  | "forgot-password"
  | "candidate-dashboard"
  | "candidate-applications"
  | "candidate-profile"
  | "candidate-settings"
  | "company-dashboard"
  | "company-job-new"
  | "company-job-edit"
  | "company-applicants"
  | "company-profile"
  | "company-settings";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message?: string;
}
