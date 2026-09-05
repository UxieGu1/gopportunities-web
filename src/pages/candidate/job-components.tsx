import { useState, type ReactNode } from "react";
import { useApp } from "../../context";
import { MY_APPLICATIONS } from "../../data";
import type { Job } from "../../types";
import { Badge, Button, Card, ConfirmDialog, JobTypeBadge, RemoteBadge } from "../../ui";

export const MapPin = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const DollarSign = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
  </svg>
);

export const Clock = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const ExternalLink = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export const Upload = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

export function JobCard({ job, onView, applied }: { job: Job; onView: () => void; applied?: boolean }) {
  return (
    <Card hoverable onClick={onView} className="group h-full flex flex-col justify-between p-5">
      <div className="flex gap-4 mb-4">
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
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{job.description}</p>
        </div>
      </div>
      
      {/* Esse flex e mt-auto jogam o botão sempre pro final do card de forma alinhada */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-800/60">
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
    </Card>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">{title}</h3>
      {children}
    </div>
  );
}

export function JobDetailsPanel({ job }: { job: Job }) {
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
      <div className="flex gap-4">
        <div className="w-14 h-14 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-gray-700">
          <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight mb-1">{job.title}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{job.companyName}</p>
        </div>
      </div>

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
          {job.responsibilities.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-2 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Requirements">
        <ul className="space-y-2">
          {job.requirements.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500 mt-2 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Benefits">
        <ul className="space-y-2">
          {job.benefits.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <svg
                className="w-3.5 h-3.5 text-green-500 dark:text-green-400 mt-0.5 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Skills">
        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <Badge key={skill} variant="indigo">
              {skill}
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
