import { useApp } from "@/context";
import { LoginPage, RegisterPage, ForgotPasswordPage } from "@/pages/auth";
import {
  CandidateDashboard,
  MyApplicationsPage,
  CandidateProfilePage,
  SettingsPage as CandidateSettingsPage,
} from "@/pages/candidate";
import {
  CompanyDashboard,
  JobFormPage,
  ApplicantTrackingPage,
  CompanyProfilePage,
} from "@/pages/company";

export function AppRouter() {
  const { page } = useApp();

  switch (page) {
    case "login":
      return <LoginPage />;
    case "register":
      return <RegisterPage />;
    case "forgot-password":
      return <ForgotPasswordPage />;
    case "candidate-dashboard":
      return <CandidateDashboard />;
    case "candidate-applications":
      return <MyApplicationsPage />;
    case "candidate-profile":
      return <CandidateProfilePage />;
    case "candidate-settings":
      return <CandidateSettingsPage />;
    case "company-dashboard":
      return <CompanyDashboard />;
    case "company-job-new":
      return <JobFormPage editing={false} />;
    case "company-job-edit":
      return <JobFormPage editing />;
    case "company-applicants":
      return <ApplicantTrackingPage />;
    case "company-profile":
      return <CompanyProfilePage />;
    case "company-settings":
      return <CandidateSettingsPage />;
    default:
      return <LoginPage />;
  }
}
