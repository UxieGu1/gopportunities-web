import { useMemo } from "react";
import type { AppStatus, Candidate } from "../../types";
import { ApplicationStatusBadge, Avatar, Badge, Button } from "../../ui";
import { FileIcon, LinkedInIcon } from "../../components/icons";

export function CandidateRow({
  candidate,
  onView,
  onStatusChange,
}: {
  candidate: Candidate;
  onView: () => void;
  onStatusChange: (status: AppStatus) => void;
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
          {candidate.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="indigo" className="text-[10px]">
              {skill}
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
      <td className="px-5 py-3.5" onClick={(event) => event.stopPropagation()}>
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

export function CandidateDetailPanel({
  candidate,
  onStatusChange,
}: {
  candidate: Candidate;
  onStatusChange: (status: AppStatus) => void;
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
          {candidate.skills.map((skill) => (
            <Badge key={skill} variant="indigo">
              {skill}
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
