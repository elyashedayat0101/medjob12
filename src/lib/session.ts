import { cookies } from "next/headers";

export type ViewerRole = "candidate" | "employer" | "admin";

export type Viewer = {
  role: ViewerRole;
  userId: string;
  candidateId: string | null;
  orgId: string | null;
  name: string;
  title: string;
};

const COOKIE = "medjobs_role";

export const VIEWERS: Record<ViewerRole, Viewer> = {
  candidate: { role: "candidate", userId: "u-candidate", candidateId: "c-1", orgId: null, name: "سارا محمدی", title: "پرستار ICU" },
  employer: { role: "employer", userId: "u-employer", candidateId: null, orgId: "org-aria", name: "مریم رضایی", title: "مدیر جذب بیمارستان آریا" },
  admin: { role: "admin", userId: "u-admin", candidateId: null, orgId: null, name: "زهرا نیک‌نام", title: "مدیر پلتفرم مدجابز" },
};

export async function getViewer(): Promise<Viewer> {
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  const role: ViewerRole = raw === "employer" || raw === "admin" || raw === "candidate" ? raw : "candidate";
  return VIEWERS[role];
}

export async function setViewerRole(role: ViewerRole): Promise<void> {
  const store = await cookies();
  store.set(COOKIE, role, { httpOnly: false, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
}
