import { useState, useMemo } from "react";
import { useApp } from "../context";
import { JOBS, MY_APPLICATIONS } from "../data";
import type { Job, Application } from "../types";
import {
  Button,
  Input,
  Select,
  Badge,
  Avatar,
  Card,
  StatCard,
  SlidePanel,
  SearchInput,
  JobTypeBadge,
  RemoteBadge,
  ApplicationStatusBadge,
  EmptyState,
  Pagination,
  Toggle,
  ConfirmDialog,
} from "../ui";
import { AppShell, ThemeToggle } from "../layout";

const MapPin = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const DollarSign = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
  </svg>
);
const Clock = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const ExternalLink = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
const Upload = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

// ─── JobCard ───────────────────────────────────────────────────────────────────

function JobCard({ job, onView, applied }: { job: Job; onView: () => void; applied?: boolean }) {
  return (
    <Card hoverable onClick={onView} className="group">
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-gray-700">
          <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
              {job.title}
            </h3>
            {applied && (
              <Badge variant="success" className="flex-shrink-0 text-[10px]">
                Applied
              </Badge>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{job.companyName}</p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            <RemoteBadge isRemote={job.isRemote} />
            <JobTypeBadge type={job.jobType} />
            <Badge variant="gray" className="flex items-center gap-1">
              <MapPin />
              {job.location}
            </Badge>
            <Badge variant="gray" className="flex items-center gap-1">
              <DollarSign />
              {job.salary}
            </Badge>
            <Badge variant="gray" className="flex items-center gap-1">
              <Clock />
              {job.postedAt}
            </Badge>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{job.description}</p>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={onView}
              className="text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
            >
              View Details
            </Button>
            <span className="text-xs text-gray-400 dark:text-gray-500">{job.applicantCount} applicants</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ─── Section helper ────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">{title}</h3>
      {children}
    </div>
  );
}

// ─── JobDetailsPanel ────────────────────────────────────────────────────────────

function JobDetailsPanel({ job }: { job: Job }) {
  const { addToast } = useApp();
  const appliedJobIds = MY_APPLICATIONS.map((a) => a.jobId);
  const [applied, setApplied] = useState(appliedJobIds.includes(job.id));
  const [applying, setApplying] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleApply = async () => {
    setApplying(true);
    await new Promise((r) => setTimeout(r, 900));
    setApplying(false);
    setApplied(true);
    addToast({
      type: "success",
      title: "Application submitted!",
      message: `Applied to ${job.title} at ${job.companyName}.`,
    });
    setConfirmOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex gap-4">
        <div className="w-14 h-14 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-gray-700">
          <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight mb-1">{job.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{job.companyName}</p>
        </div>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Location", value: job.location },
          { label: "Salary", value: job.salary },
          { label: "Type", value: job.jobType },
          { label: "Work Mode", value: job.isRemote ? "Remote" : "On-site" },
          { label: "Posted", value: job.postedAt },
          { label: "Applicants", value: `${job.applicantCount} applicants` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{label}</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{value}</p>
          </div>
        ))}
      </div>

      {/* Apply CTA */}
      {applied ? (
        <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-xl">
          <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/60 flex items-center justify-center flex-shrink-0">
            <svg
              className="w-4 h-4 text-green-600 dark:text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-green-800 dark:text-green-300">Application Submitted</p>
            <p className="text-xs text-green-600 dark:text-green-400">You will be notified of any updates.</p>
          </div>
        </div>
      ) : (
        <Button fullWidth size="lg" onClick={() => setConfirmOpen(true)} loading={applying}>
          Apply Now
        </Button>
      )}

      <Section title="About the Position">
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{job.description}</p>
      </Section>

      <Section title="Responsibilities">
        <ul className="space-y-2">
          {job.responsibilities.map((r, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-2 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Requirements">
        <ul className="space-y-2">
          {job.requirements.map((r, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 mt-2 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Benefits">
        <ul className="space-y-2">
          {job.benefits.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <svg
                className="w-3.5 h-3.5 text-green-500 dark:text-green-400 mt-0.5 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {b}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <div className="flex flex-wrap gap-2">
          {job.skills.map((s) => (
            <Badge key={s} variant="indigo">
              {s}
            </Badge>
          ))}
        </div>
      </Section>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleApply}
        title="Confirm Application"
        message={`You are about to apply for ${job.title} at ${job.companyName}. Make sure your profile and resume are up to date.`}
        confirmLabel="Submit Application"
        confirmVariant="primary"
      />
    </div>
  );
}

// ─── CandidateDashboard ────────────────────────────────────────────────────────

const JOB_TYPES = ["All", "Full-time", "Part-time", "Contract", "Freelance"];
const PAGE_SIZE = 5;

export function CandidateDashboard() {
  const { user, selectedJobId, setSelectedJobId } = useApp();
  const [search, setSearch] = useState("");
  const [remote, setRemote] = useState(false);
  const [jobType, setJobType] = useState("All");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(1);

  const appliedJobIds = useMemo(() => MY_APPLICATIONS.map((a) => a.jobId), []);

  const filtered = useMemo(() => {
    return JOBS.filter((job) => {
      const matchSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.companyName.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchRemote = !remote || job.isRemote;
      const matchType = jobType === "All" || job.jobType === jobType;
      const matchLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
      return matchSearch && matchRemote && matchType && matchLocation;
    });
  }, [search, remote, jobType, location]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const selectedJob = selectedJobId ? JOBS.find((j) => j.id === selectedJobId) : null;

  return (
    <AppShell title="Find Opportunities">
      <div className="p-4 sm:p-6 space-y-6 max-w-4xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Good morning, {user?.name?.split(" ")[0]} 👋
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Find your next opportunity from {JOBS.length} open positions.
          </p>
        </div>

        {/* Filters */}
        <Card padding="sm">
          <div className="space-y-3">
            <SearchInput
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search by title, company, or skill..."
            />
            <div className="flex flex-wrap items-center gap-3">
              <Input
                placeholder="Location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                inputSize="sm"
                className="w-40"
                leadingIcon={
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              />
              <Select
                value={jobType}
                onChange={(e) => {
                  setJobType(e.target.value);
                  setPage(1);
                }}
                className="w-36"
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
              <Toggle
                checked={remote}
                onChange={(v) => {
                  setRemote(v);
                  setPage(1);
                }}
                label="Remote only"
              />
              {(search || remote || jobType !== "All" || location) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setRemote(false);
                    setJobType("All");
                    setLocation("");
                    setPage(1);
                  }}
                >
                  Clear filters
                </Button>
              )}
              <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </Card>

        {/* Results */}
        {paginated.length === 0 ? (
          <EmptyState
            icon={
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            }
            title="No jobs found"
            description="Try adjusting your filters or searching for something different."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setRemote(false);
                  setJobType("All");
                  setLocation("");
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">
            {paginated.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                applied={appliedJobIds.includes(job.id)}
                onView={() => setSelectedJobId(job.id)}
              />
            ))}
            <Pagination page={page} total={filtered.length} pageSize={PAGE_SIZE} onChange={setPage} />
          </div>
        )}
      </div>

      <SlidePanel
        open={!!selectedJob}
        onClose={() => setSelectedJobId(null)}
        title={selectedJob?.title ?? ""}
        width="lg"
      >
        {selectedJob && <JobDetailsPanel job={selectedJob} />}
      </SlidePanel>
    </AppShell>
  );
}

// ─── MyApplicationsPage ────────────────────────────────────────────────────────

const STATUS_ORDER: Record<string, number> = { interview: 0, reviewing: 1, applied: 2, hired: 3, rejected: 4 };

export function MyApplicationsPage() {
  const { selectedJobId, setSelectedJobId } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const stats = useMemo(
    () => ({
      total: MY_APPLICATIONS.length,
      reviewing: MY_APPLICATIONS.filter((a) => a.status === "reviewing").length,
      interview: MY_APPLICATIONS.filter((a) => a.status === "interview").length,
      hired: MY_APPLICATIONS.filter((a) => a.status === "hired").length,
    }),
    [],
  );

  const filtered = useMemo(() => {
    return MY_APPLICATIONS.filter((app) => {
      const matchSearch =
        !search ||
        app.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
        app.companyName.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || app.status === statusFilter;
      return matchSearch && matchStatus;
    }).sort((a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9));
  }, [search, statusFilter]);

  const selectedJob = selectedJobId ? JOBS.find((j) => j.id === selectedJobId) : null;

  return (
    <AppShell title="My Applications">
      <div className="p-4 sm:p-6 space-y-6 max-w-4xl">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">My Applications</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Track the status of all your job applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard
            label="Total Applied"
            value={stats.total}
            color="indigo"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            }
          />
          <StatCard
            label="Under Review"
            value={stats.reviewing}
            color="blue"
            icon={
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            }
          />
          <StatCard
            label="Interviews"
            value={stats.interview}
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

        <div className="flex flex-wrap gap-3 items-center">
          <SearchInput value={search} onChange={setSearch} placeholder="Search applications..." className="w-64" />
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-40">
            <option value="all">All Statuses</option>
            <option value="applied">Applied</option>
            <option value="reviewing">Reviewing</option>
            <option value="interview">Interview</option>
            <option value="hired">Hired</option>
            <option value="rejected">Rejected</option>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            }
            title={search || statusFilter !== "all" ? "No matching applications" : "No applications yet"}
            description={
              search || statusFilter !== "all"
                ? "Try different filters."
                : "Start applying to jobs to track your progress here."
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((app) => (
              <ApplicationCard key={app.id} application={app} onViewJob={() => setSelectedJobId(app.jobId)} />
            ))}
          </div>
        )}
      </div>

      <SlidePanel
        open={!!selectedJob}
        onClose={() => setSelectedJobId(null)}
        title={selectedJob?.title ?? ""}
        width="lg"
      >
        {selectedJob && <JobDetailsPanel job={selectedJob} />}
      </SlidePanel>
    </AppShell>
  );
}

function ApplicationCard({ application, onViewJob }: { application: Application; onViewJob: () => void }) {
  return (
    <Card>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-gray-700">
          <img src={application.companyLogo} alt={application.companyName} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                {application.jobTitle}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{application.companyName}</p>
            </div>
            <ApplicationStatusBadge status={application.status} />
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
              <MapPin />
              {application.location}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
              <DollarSign />
              {application.salary}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
              <Clock />
              Applied {application.appliedAt}
            </span>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onViewJob} className="flex-shrink-0 hidden sm:flex">
          View job <ExternalLink />
        </Button>
      </div>
    </Card>
  );
}

// ─── CandidateProfilePage ──────────────────────────────────────────────────────

export function CandidateProfilePage() {
  const { user, addToast } = useApp();
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    about:
      "Frontend developer with 5+ years of experience building scalable web applications. Passionate about performance, accessibility, and clean code.",
    linkedinUrl: "https://linkedin.com/in/alexrivera",
    portfolioUrl: "https://alexrivera.dev",
  });
  const [skills, setSkills] = useState(["React", "TypeScript", "Next.js", "GraphQL", "Node.js"]);
  const [resume, setResume] = useState<{ name: string; date: string } | null>({
    name: "alex_rivera_resume_2026.pdf",
    date: "Aug 15, 2026",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [removeConfirm, setRemoveConfirm] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setSaving(false);
    addToast({ type: "success", title: "Profile updated successfully." });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      addToast({ type: "error", title: "Only PDF files are accepted." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      addToast({ type: "error", title: "File must be under 5 MB." });
      return;
    }
    setUploading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setUploading(false);
    setResume({ name: file.name, date: "Sep 4, 2026" });
    addToast({ type: "success", title: "Resume uploaded!", message: file.name });
  };

  return (
    <AppShell title="My Profile">
      <form onSubmit={handleSave} className="p-4 sm:p-6 max-w-2xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">My Profile</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage your personal and professional information.
          </p>
        </div>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Personal Information</h3>
          <div className="flex items-center gap-4 mb-5">
            <Avatar src={user?.avatar} name={form.name} size="xl" />
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{form.name}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{form.email}</p>
              <Button variant="outline" size="sm" type="button">
                Change photo
              </Button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
            <Input
              label="Email address"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Professional Information</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">About</label>
              <textarea
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/60 px-3 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={4}
                value={form.about}
                onChange={(e) => set("about", e.target.value)}
              />
            </div>
            <SkillTagInput skills={skills} onChange={setSkills} />
            <Input
              label="LinkedIn URL"
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => set("linkedinUrl", e.target.value)}
              placeholder="https://linkedin.com/in/yourhandle"
              leadingIcon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              }
            />
            <Input
              label="Portfolio URL"
              type="url"
              value={form.portfolioUrl}
              onChange={(e) => set("portfolioUrl", e.target.value)}
              placeholder="https://yourportfolio.com"
              leadingIcon={
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
              }
            />
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Resume</h3>
          {resume ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
                <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-900/40 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-red-500 dark:text-red-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{resume.name}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">Uploaded {resume.date}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <label className="cursor-pointer">
                  <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                  <Button variant="outline" size="sm" type="button" loading={uploading} className="pointer-events-none">
                    <Upload />
                    Replace Resume
                  </Button>
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={() => setRemoveConfirm(true)}
                  className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  Remove
                </Button>
              </div>
            </div>
          ) : (
            <label className="cursor-pointer block">
              <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center mx-auto mb-3 text-gray-500 dark:text-gray-400">
                  <Upload />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Upload your resume</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">PDF only, up to 5 MB</p>
                {uploading && (
                  <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full animate-pulse" style={{ width: "60%" }} />
                  </div>
                )}
              </div>
            </label>
          )}
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Changes
          </Button>
        </div>
      </form>

      <ConfirmDialog
        open={removeConfirm}
        onClose={() => setRemoveConfirm(false)}
        onConfirm={() => {
          setResume(null);
          addToast({ type: "info", title: "Resume removed." });
        }}
        title="Remove Resume"
        message="Are you sure you want to remove your resume? Companies will not be able to view it."
        confirmLabel="Remove"
        confirmVariant="destructive"
      />
    </AppShell>
  );
}

function SkillTagInput({ skills, onChange }: { skills: string[]; onChange: (s: string[]) => void }) {
  const [input, setInput] = useState("");
  const add = () => {
    const v = input.trim();
    if (v && !skills.includes(v)) {
      onChange([...skills, v]);
      setInput("");
    }
  };
  const remove = (s: string) => onChange(skills.filter((x) => x !== s));
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Skills</label>
      <div className="flex flex-wrap gap-1.5 p-2 min-h-[42px] rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800/60 focus-within:ring-2 focus-within:ring-indigo-500">
        {skills.map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-md text-xs font-medium"
          >
            {s}
            <button
              type="button"
              onClick={() => remove(s)}
              className="hover:text-indigo-900 dark:hover:text-indigo-100"
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </span>
        ))}
        <input
          className="flex-1 min-w-[100px] text-sm outline-none text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 bg-transparent"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={skills.length === 0 ? "Add a skill..." : ""}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">Press Enter or comma to add</p>
    </div>
  );
}

// ─── SettingsPage ──────────────────────────────────────────────────────────────

export function SettingsPage() {
  const { addToast } = useApp();
  const [notifications, setNotifications] = useState({ email: true, sms: false, marketing: true });
  return (
    <AppShell title="Settings">
      <div className="p-4 sm:p-6 max-w-2xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Settings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage your account preferences and notifications.
          </p>
        </div>
        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">Appearance</h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">Choose how Gopportunities looks to you.</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                Light, dark, or follow your system preference
              </p>
            </div>
            <ThemeToggle />
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Notifications</h3>
          <div className="space-y-4">
            <Toggle
              checked={notifications.email} 
              onChange={(v) => setNotifications((n) => ({ ...n, email: v }))}
              label="Email notifications"
              description="Receive updates on your applications via email"
            />
            <Toggle
              checked={notifications.sms}
              onChange={(v) => setNotifications((n) => ({ ...n, sms: v }))}
              label="SMS notifications"
              description="Receive important updates as text messages"
            />
            <Toggle
              checked={notifications.marketing}
              onChange={(v) => setNotifications((n) => ({ ...n, marketing: v }))}
              label="Product updates"
              description="News and feature announcements from Gopportunities"
            />
          </div>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">Security</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => addToast({ type: "info", title: "Password reset email sent." })}
          >
            Change Password
          </Button>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Last changed 3 months ago.</p>
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">Danger Zone</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            Permanently delete your account and all associated data.
          </p>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => addToast({ type: "error", title: "Contact support to delete your account." })}
          >
            Delete Account
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}
