import { useState, useMemo } from "react";
import { useApp } from "../context";
import { COMPANY_JOBS, ATS_CANDIDATES, COMPANY_PROFILE } from "../data";
import type { Candidate, AppStatus } from "../types";
import {
  Button,
  Input,
  Select,
  Toggle,
  Badge,
  Avatar,
  Card,
  StatCard,
  JobStatusBadge,
  ApplicationStatusBadge,
  SlidePanel,
  SearchInput,
  DropdownMenu,
  ConfirmDialog,
  EmptyState,
  Modal,
} from "../ui";
import { AppShell } from "../layout";

// ─── Icons ─────────────────────────────────────────────────────────────────────

const EllipsisH = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const EditIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const EyeIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const UsersIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
);
const PauseIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
);
const CloseCircleIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);
const LinkedInIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const FileIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

// ─── CompanyDashboard ──────────────────────────────────────────────────────────

export function CompanyDashboard() {
  const { user, navigate, setApplicantsJobId, setEditingJobId, addToast } = useApp();
  const [jobs, setJobs] = useState(COMPANY_JOBS);
  const [confirmClose, setConfirmClose] = useState<string | null>(null);
  const [confirmPause, setConfirmPause] = useState<string | null>(null);

  const stats = useMemo(
    () => ({
      active: jobs.filter((j) => j.status === "open").length,
      applicants: jobs.reduce((s, j) => s + j.applicantCount, 0),
      interviews: ATS_CANDIDATES.filter((c) => c.applicationStatus === "interview").length,
      hired: ATS_CANDIDATES.filter((c) => c.applicationStatus === "hired").length,
    }),
    [jobs],
  );

  const togglePause = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: j.status === "paused" ? "open" : "paused" } : j)));
    addToast({ type: "success", title: "Job status updated." });
  };

  const closeJob = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: "closed" } : j)));
    addToast({ type: "info", title: "Job closed." });
  };

  return (
    <AppShell
      title="Dashboard"
      actions={
        <Button size="sm" onClick={() => navigate("company-job-new")}>
          <PlusIcon />
          Post New Job
        </Button>
      }
    >
      <div className="p-4 sm:p-6 space-y-6 max-w-5xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Welcome back, {user?.name?.split(" ")[0]}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Here is an overview of your hiring activity.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard
            label="Active Jobs"
            value={stats.active}
            color="indigo"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
              </svg>
            }
          />
          <StatCard label="Total Applicants" value={stats.applicants} color="blue" icon={<UsersIcon />} />
          <StatCard
            label="Interviews"
            value={stats.interviews}
            color="amber"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87" />
                <path d="M16 3.13a4 4 0 010 7.75" />
              </svg>
            }
          />
          <StatCard
            label="Hired"
            value={stats.hired}
            color="green"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            }
          />
        </div>

        <Card padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">My Job Openings</h3>
            <Button variant="outline" size="sm" onClick={() => navigate("company-job-new")}>
              <PlusIcon />
              Post New Job
            </Button>
          </div>
          {jobs.length === 0 ? (
            <EmptyState
              title="No job openings yet"
              description="Post your first job to start receiving applications."
              action={<Button onClick={() => navigate("company-job-new")}>Post a Job</Button>}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Job Title
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden sm:table-cell">
                      Date Posted
                    </th>
                    <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">
                      Applicants
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Status
                    </th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {jobs.map((job) => (
                    <tr key={job.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900 dark:text-gray-100">{job.title}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                          {job.location} · {job.jobType}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-gray-500 dark:text-gray-400 hidden sm:table-cell">
                        {job.postedAt}
                      </td>
                      <td className="px-5 py-4 text-right hidden md:table-cell">
                        <button
                          onClick={() => {
                            setApplicantsJobId(job.id);
                            navigate("company-applicants");
                          }}
                          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                        >
                          {job.applicantCount}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <JobStatusBadge status={job.status} />
                      </td>
                      <td className="px-5 py-4">
                        <DropdownMenu
                          trigger={
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                              <EllipsisH />
                            </button>
                          }
                          items={[
                            {
                              label: "View Applicants",
                              icon: <UsersIcon />,
                              onClick: () => {
                                setApplicantsJobId(job.id);
                                navigate("company-applicants");
                              },
                            },
                            {
                              label: "Edit Job",
                              icon: <EditIcon />,
                              onClick: () => {
                                setEditingJobId(job.id);
                                navigate("company-job-edit");
                              },
                            },
                            {
                              label: job.status === "paused" ? "Resume Job" : "Pause Job",
                              icon: <PauseIcon />,
                              onClick: () => setConfirmPause(job.id),
                            },
                            {
                              label: "Close Job",
                              icon: <CloseCircleIcon />,
                              onClick: () => setConfirmClose(job.id),
                              danger: true,
                            },
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <ConfirmDialog
        open={!!confirmPause}
        onClose={() => setConfirmPause(null)}
        onConfirm={() => confirmPause && togglePause(confirmPause)}
        title="Update Job Status"
        message="Are you sure you want to change the status of this job posting?"
        confirmLabel="Confirm"
        confirmVariant="primary"
      />
      <ConfirmDialog
        open={!!confirmClose}
        onClose={() => setConfirmClose(null)}
        onConfirm={() => confirmClose && closeJob(confirmClose)}
        title="Close Job Posting"
        message="Closing this job will stop accepting new applications. This action cannot be undone."
        confirmLabel="Close Job"
        confirmVariant="destructive"
      />
    </AppShell>
  );
}

// ─── JobFormPage ───────────────────────────────────────────────────────────────

export function JobFormPage({ editing = false }: { editing?: boolean }) {
  const { navigate, editingJobId, addToast } = useApp();
  const existingJob = editing && editingJobId ? COMPANY_JOBS.find((j) => j.id === editingJobId) : null;

  const [form, setForm] = useState({
    title: existingJob?.title ?? "",
    description: existingJob?.description ?? "",
    location: existingJob?.location ?? "",
    isRemote: existingJob?.isRemote ?? true,
    salary: existingJob?.salary ?? "",
    jobType: existingJob?.jobType ?? "Full-time",
    externalUrl: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const set = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "Job title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.salary.trim()) e.salary = "Salary range is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 1000));
    setPublishing(false);
    addToast({
      type: "success",
      title: editing ? "Job updated!" : "Job published!",
      message: `"${form.title}" is now live.`,
    });
    navigate("company-dashboard");
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    addToast({ type: "info", title: "Draft saved." });
  };

  const textareaClass = `w-full rounded-lg border bg-white dark:bg-gray-800/60 px-3 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-offset-0 resize-none ${errors.description ? "border-red-400 dark:border-red-500 focus:ring-red-500" : "border-gray-300 dark:border-gray-600 focus:ring-indigo-500"}`;

  return (
    <AppShell title={editing ? "Edit Job" : "Post New Job"}>
      <form onSubmit={handlePublish} className="p-4 sm:p-6 max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("company-dashboard")}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {editing ? "Edit Job Posting" : "Post a New Job"}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {editing ? "Update the details of this opening." : "Fill in the details to attract the right candidates."}
            </p>
          </div>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Basic Information</h3>
          <div className="space-y-4">
            <Input
              label="Job Title"
              placeholder="e.g. Senior Frontend Engineer"
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
              error={errors.title}
            />
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              <textarea
                className={textareaClass}
                rows={6}
                placeholder="Describe the role, team, and what makes it exciting..."
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
              {errors.description && <p className="text-xs text-red-600 dark:text-red-400">{errors.description}</p>}
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Location &amp; Work Mode</h3>
          <div className="space-y-4">
            <Input
              label="Location"
              placeholder="e.g. New York, NY or Remote"
              value={form.location}
              onChange={(e) => set("location", e.target.value)}
              error={errors.location}
              leadingIcon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              }
            />
            <Toggle
              checked={form.isRemote}
              onChange={(v) => set("isRemote", v)}
              label="Remote position"
              description="This job can be done fully remote"
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Compensation &amp; Type</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Salary Range"
              placeholder="e.g. $120k – $160k"
              value={form.salary}
              onChange={(e) => set("salary", e.target.value)}
              error={errors.salary}
              leadingIcon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
              }
            />
            <Select label="Job Type" value={form.jobType} onChange={(e) => set("jobType", e.target.value)}>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </Select>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">Application URL</h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
            Redirect applicants to an external form (optional).
          </p>
          <Input
            placeholder="https://yourcompany.com/careers/..."
            value={form.externalUrl}
            onChange={(e) => set("externalUrl", e.target.value)}
            type="url"
            leadingIcon={
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
            }
          />
        </Card>

        <div className="flex items-center justify-between gap-3">
          <Button type="button" variant="outline" onClick={() => navigate("company-dashboard")}>
            Cancel
          </Button>
          <div className="flex gap-2">
            <Button type="button" variant="secondary" loading={saving} onClick={handleSaveDraft}>
              Save Draft
            </Button>
            <Button type="submit" loading={publishing}>
              {editing ? "Save Changes" : "Publish Job"}
            </Button>
          </div>
        </div>
      </form>
    </AppShell>
  );
}

// ─── ApplicantTrackingPage ─────────────────────────────────────────────────────

const PIPELINE: { status: AppStatus; label: string }[] = [
  { status: "applied", label: "Applied" },
  { status: "reviewing", label: "Reviewing" },
  { status: "interview", label: "Interview" },
  { status: "hired", label: "Hired" },
  { status: "rejected", label: "Rejected" },
];

export function ApplicantTrackingPage() {
  const { navigate, addToast } = useApp();
  const [candidates, setCandidates] = useState(ATS_CANDIDATES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AppStatus | "all">("all");
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [confirmReject, setConfirmReject] = useState<Candidate | null>(null);

  const job = COMPANY_JOBS[0];

  const filtered = useMemo(() => {
    return candidates.filter((c) => {
      const matchSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchStatus = statusFilter === "all" || c.applicationStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [candidates, search, statusFilter]);

  const updateStatus = (id: string, status: AppStatus) => {
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, applicationStatus: status } : c)));
    const candidate = candidates.find((c) => c.id === id);
    addToast({
      type: "success",
      title: `${candidate?.name} moved to ${PIPELINE.find((p) => p.status === status)?.label}.`,
    });
    if (selected?.id === id) setSelected((s) => (s ? { ...s, applicationStatus: status } : null));
  };

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    candidates.forEach((c) => {
      if (c.applicationStatus) counts[c.applicationStatus] = (counts[c.applicationStatus] ?? 0) + 1;
    });
    return counts;
  }, [candidates]);

  return (
    <AppShell
      title="Applicants"
      actions={
        <Button variant="outline" size="sm" onClick={() => navigate("company-dashboard")}>
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to Dashboard
        </Button>
      }
    >
      <div className="p-4 sm:p-6 space-y-6 max-w-5xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{job.title}</h2>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <span className="text-sm text-gray-500 dark:text-gray-400">{job.companyName}</span>
            <span className="text-gray-300 dark:text-gray-600">·</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{candidates.length} applicants</span>
            <JobStatusBadge status={job.status} />
          </div>
        </div>

        {/* Pipeline summary */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {PIPELINE.map(({ status, label }) => (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? "all" : status)}
              className={`p-3 rounded-xl border text-center transition-all duration-150 ${statusFilter === status ? "border-indigo-400 dark:border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30" : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600"}`}
            >
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100">{statusCounts[status] ?? 0}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <SearchInput value={search} onChange={setSearch} placeholder="Search by name or skill..." className="w-64" />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as AppStatus | "all")}
            className="w-40"
          >
            <option value="all">All Stages</option>
            {PIPELINE.map(({ status, label }) => (
              <option key={status} value={status}>
                {label}
              </option>
            ))}
          </Select>
          <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">
            {filtered.length} candidate{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No candidates found" description="Try adjusting the filters." />
        ) : (
          <Card padding="none">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700">
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Candidate
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden md:table-cell">
                      Skills
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide hidden sm:table-cell">
                      Applied
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      Stage
                    </th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {filtered.map((candidate) => (
                    <CandidateRow
                      key={candidate.id}
                      candidate={candidate}
                      onView={() => setSelected(candidate)}
                      onStatusChange={(s) =>
                        s === "rejected" ? setConfirmReject(candidate) : updateStatus(candidate.id, s)
                      }
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>

      <SlidePanel open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ""} width="lg">
        {selected && (
          <CandidateDetailPanel
            candidate={selected}
            onStatusChange={(s) => (s === "rejected" ? setConfirmReject(selected) : updateStatus(selected.id, s))}
          />
        )}
      </SlidePanel>

      <ConfirmDialog
        open={!!confirmReject}
        onClose={() => setConfirmReject(null)}
        onConfirm={() => confirmReject && updateStatus(confirmReject.id, "rejected")}
        title="Reject Candidate"
        message={`Are you sure you want to reject ${confirmReject?.name}? They will be notified.`}
        confirmLabel="Reject"
        confirmVariant="destructive"
      />
    </AppShell>
  );
}

function CandidateRow({
  candidate,
  onView,
  onStatusChange,
}: {
  candidate: Candidate;
  onView: () => void;
  onStatusChange: (s: AppStatus) => void;
}) {
  const nextSteps = useMemo(() => {
    switch (candidate.applicationStatus) {
      case "applied":
        return [{ label: "Move to Reviewing", status: "reviewing" as AppStatus }];
      case "reviewing":
        return [{ label: "Invite to Interview", status: "interview" as AppStatus }];
      case "interview":
        return [
          { label: "Hire", status: "hired" as AppStatus },
          { label: "Reject", status: "rejected" as AppStatus, danger: true },
        ];
      default:
        return [];
    }
  }, [candidate.applicationStatus]);

  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors cursor-pointer" onClick={onView}>
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar src={candidate.avatar} name={candidate.name} size="sm" />
          <div>
            <p className="font-medium text-gray-900 dark:text-gray-100">{candidate.name}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{candidate.email}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 hidden md:table-cell">
        <div className="flex flex-wrap gap-1">
          {candidate.skills.slice(0, 3).map((s) => (
            <Badge key={s} variant="indigo" className="text-[10px]">
              {s}
            </Badge>
          ))}
          {candidate.skills.length > 3 && (
            <span className="text-xs text-gray-400 dark:text-gray-500">+{candidate.skills.length - 3}</span>
          )}
        </div>
      </td>
      <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400 hidden sm:table-cell text-xs">
        {candidate.appliedAt}
      </td>
      <td className="px-5 py-3.5">
        <ApplicationStatusBadge status={candidate.applicationStatus ?? "applied"} />
      </td>
      <td className="px-5 py-3.5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1.5">
          {nextSteps.map(({ label, status, danger }) => (
            <Button
              key={status}
              variant={danger ? "destructive" : "outline"}
              size="sm"
              onClick={() => onStatusChange(status)}
              className="whitespace-nowrap text-xs"
            >
              {label}
            </Button>
          ))}
        </div>
      </td>
    </tr>
  );
}

function CandidateDetailPanel({
  candidate,
  onStatusChange,
}: {
  candidate: Candidate;
  onStatusChange: (s: AppStatus) => void;
}) {
  const actionButtons = useMemo(() => {
    switch (candidate.applicationStatus) {
      case "applied":
        return [{ label: "Move to Reviewing", status: "reviewing" as AppStatus, variant: "primary" as const }];
      case "reviewing":
        return [{ label: "Invite to Interview", status: "interview" as AppStatus, variant: "primary" as const }];
      case "interview":
        return [
          { label: "Hire Candidate", status: "hired" as AppStatus, variant: "primary" as const },
          { label: "Reject", status: "rejected" as AppStatus, variant: "destructive" as const },
        ];
      default:
        return [];
    }
  }, [candidate.applicationStatus]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start gap-4">
        <Avatar src={candidate.avatar} name={candidate.name} size="xl" />
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{candidate.name}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{candidate.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <ApplicationStatusBadge status={candidate.applicationStatus ?? "applied"} />
            {candidate.appliedAt && (
              <span className="text-xs text-gray-400 dark:text-gray-500">Applied {candidate.appliedAt}</span>
            )}
          </div>
        </div>
      </div>

      {actionButtons.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {actionButtons.map(({ label, status, variant }) => (
            <Button key={status} variant={variant} onClick={() => onStatusChange(status)}>
              {label}
            </Button>
          ))}
        </div>
      )}
      {(candidate.applicationStatus === "hired" || candidate.applicationStatus === "rejected") && (
        <div
          className={`flex items-center gap-2 p-3 rounded-xl ${candidate.applicationStatus === "hired" ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300" : "bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300"}`}
        >
          <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span className="text-sm font-medium">
            {candidate.applicationStatus === "hired" ? "Candidate hired!" : "Candidate rejected"}
          </span>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Professional Summary</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{candidate.about}</p>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {candidate.skills.map((s) => (
            <Badge key={s} variant="indigo">
              {s}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Links &amp; Documents</h3>
        <div className="space-y-2">
          {candidate.resumeFilename && (
            <a
              href="#"
              className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/40 flex items-center justify-center flex-shrink-0 text-red-500 dark:text-red-400">
                <FileIcon />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 truncate">
                  {candidate.resumeFilename}
                </p>
                {candidate.resumeUploadedAt && (
                  <p className="text-xs text-gray-400 dark:text-gray-500">Uploaded {candidate.resumeUploadedAt}</p>
                )}
              </div>
              <svg
                className="w-4 h-4 text-gray-400 dark:text-gray-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          )}
          {candidate.linkedinUrl && (
            <a
              href={candidate.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400">
                <LinkedInIcon />
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-300">
                LinkedIn Profile
              </p>
            </a>
          )}
          {candidate.portfolioUrl && (
            <a
              href={candidate.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center flex-shrink-0 text-indigo-600 dark:text-indigo-400">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
                Portfolio Website
              </p>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── CompanyProfilePage ────────────────────────────────────────────────────────

export function CompanyProfilePage() {
  const { addToast } = useApp();
  const [form, setForm] = useState({
    name: COMPANY_PROFILE.name,
    description: COMPANY_PROFILE.description,
    website: COMPANY_PROFILE.website,
    location: COMPANY_PROFILE.location,
    industry: COMPANY_PROFILE.industry,
    employeeCount: COMPANY_PROFILE.employeeCount,
  });
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setSaving(false);
    addToast({ type: "success", title: "Company profile updated." });
  };

  return (
    <AppShell title="Company Profile">
      <form onSubmit={handleSave} className="p-4 sm:p-6 max-w-2xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Company Profile</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Manage how your company appears to candidates.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setPreviewOpen(true)}>
            <EyeIcon />
            Preview
          </Button>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Company Logo</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              {form.name.charAt(0)}
            </div>
            <div>
              <Button type="button" variant="outline" size="sm">
                Upload Logo
              </Button>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5">PNG or SVG. Recommended 256×256px.</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Company Information</h3>
          <div className="space-y-4">
            <Input label="Company Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Company Description</label>
              <textarea
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/60 px-3 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={5}
                placeholder="Tell candidates about your company..."
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Website"
                type="url"
                placeholder="https://yourcompany.com"
                value={form.website}
                onChange={(e) => set("website", e.target.value)}
                leadingIcon={
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                }
              />
              <Input
                label="Location"
                placeholder="e.g. New York, NY"
                value={form.location}
                onChange={(e) => set("location", e.target.value)}
                leadingIcon={
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              />
              <Select label="Industry" value={form.industry} onChange={(e) => set("industry", e.target.value)}>
                <option>Data &amp; Analytics</option>
                <option>Software &amp; SaaS</option>
                <option>Fintech</option>
                <option>Healthcare</option>
                <option>E-commerce</option>
                <option>Education</option>
                <option>Other</option>
              </Select>
              <Select
                label="Company Size"
                value={form.employeeCount}
                onChange={(e) => set("employeeCount", e.target.value)}
              >
                <option>1–10</option>
                <option>11–50</option>
                <option>51–200</option>
                <option>201–500</option>
                <option>500+</option>
              </Select>
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Changes
          </Button>
        </div>
      </form>

      <Modal open={previewOpen} onClose={() => setPreviewOpen(false)} title="Company Profile Preview" size="lg">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              {form.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{form.name}</h2>
              <div className="flex flex-wrap gap-2 mt-1">
                <Badge variant="default">{form.industry}</Badge>
                <Badge variant="gray">{form.employeeCount} employees</Badge>
                <span className="text-xs text-gray-400 dark:text-gray-500">{form.location}</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{form.description}</p>
          {form.website && (
            <a
              href={form.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {form.website}
            </a>
          )}
          <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              This is how your company profile appears to candidates browsing job listings.
            </p>
          </div>
        </div>
      </Modal>
    </AppShell>
  );
}
