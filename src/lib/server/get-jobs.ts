import "server-only";

import { JobPosting } from "../../../data/jobs";

type LocalizedString = {
  ar: string;
  en: string;
};

type ApiJob = {
  id: string;
  title: LocalizedString;
  location: LocalizedString;
  type: LocalizedString;
  department: LocalizedString;
  summary: LocalizedString;
  applyEmail: string;
  deadline?: string;
};

export async function getJobs(): Promise<JobPosting[]> {
  const baseUrl = process.env.FRAPPE_BASE_URL;
  const authToken = process.env.FRAPPE_AUTH_TOKEN;

  if (!baseUrl || !authToken) {
    return [];
  }

  let res: Response;
  try {
    res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/method/simsaar_site.api.get_jobs`,
      {
        headers: {
          Authorization: authToken,
          Accept: "application/json",
        },
        next: { revalidate: 60 },
      }
    );
  } catch (error) {
    console.error("[getJobs] fetch failed", error);
    return [];
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(
      `[getJobs] FRAPPE ${res.status}: ${text || res.statusText}`
    );
    return [];
  }

  const json = await res.json().catch(() => null);
  const rawJobs =
    json?.message?.message?.jobs ??
    json?.message?.jobs ??
    json?.jobs ??
    [];

  if (!Array.isArray(rawJobs)) {
    return [];
  }

  return rawJobs.map((job: any) => ({
    id: job.id || "",
    title: { ar: job.title?.ar || "", en: job.title?.en || "" },
    location: { ar: job.location?.ar || "", en: job.location?.en || "" },
    type: { ar: job.type?.ar || "", en: job.type?.en || "" },
    department: { ar: job.department?.ar || "", en: job.department?.en || "" },
    summary: { ar: job.summary?.ar || "", en: job.summary?.en || "" },
    applyEmail: job.applyEmail || "info@pcfyemen.org",
    deadline: job.deadline || "",
  }));
}
