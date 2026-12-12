"use server";

import { db } from "@/db";
import {
  applications, auditLogs, candidates, conversations, documents, interviews, invoices, jobAlerts,
  jobs, messages, notifications, organizations, profiles, savedJobs, teamMembers,
} from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { getViewer, setViewerRole, type ViewerRole } from "@/lib/session";
import { list, num, str } from "@/lib/format";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const uid = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
const now = () => new Date();

export async function loginAction(formData: FormData): Promise<void> {
  const role = str(formData.get("role"), "candidate") as ViewerRole;
  await setViewerRole(role === "employer" || role === "admin" ? role : "candidate");
  const dest = role === "employer" ? "/employer" : role === "admin" ? "/admin" : "/dashboard";
  redirect(dest);
}

export async function logoutAction(): Promise<void> {
  await setViewerRole("candidate");
  redirect("/");
}

export async function toggleSaveJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const jobId = str(formData.get("jobId"));
  const viewer = await getViewer();
  const existing = await db.select({ id: savedJobs.id }).from(savedJobs).where(and(eq(savedJobs.userId, viewer.userId), eq(savedJobs.jobId, jobId))).limit(1);
  if (existing[0]) {
    await db.delete(savedJobs).where(eq(savedJobs.id, existing[0].id));
  } else {
    await db.insert(savedJobs).values({ id: uid("save"), userId: viewer.userId, jobId });
  }
  revalidatePath("/jobs");
  revalidatePath(`/jobs/${jobId}`);
  revalidatePath("/dashboard/saved");
  revalidatePath("/dashboard");
}

export async function applyToJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const jobId = str(formData.get("jobId"));
  const viewer = await getViewer();
  const candidateId = viewer.candidateId ?? "c-1";
  const coverLetter = str(formData.get("coverLetter"), "درخواست همکاری برای این فرصت شغلی ارسال شد.");
  const existing = await db.select({ id: applications.id }).from(applications).where(and(eq(applications.jobId, jobId), eq(applications.candidateId, candidateId))).limit(1);
  if (existing[0]) redirect(`/dashboard/applications/${existing[0].id}?duplicate=1`);

  const id = uid("app");
  const jobRows = await db.select().from(jobs).where(eq(jobs.id, jobId)).limit(1);
  const job = jobRows[0];
  await db.insert(applications).values({
    id, jobId, candidateId, status: "submitted", stage: "submitted", coverLetter,
    timeline: [{ at: now().toISOString(), label: "درخواست ارسال شد", by: "کاندید" }],
  });
  await db.insert(notifications).values([
    { id: uid("ntf"), userId: viewer.userId, type: "application", title: "درخواست شما با موفقیت ارسال شد", body: job ? `${job.title} — ${job.city}` : "", href: `/dashboard/applications/${id}`, read: false },
    { id: uid("ntf"), userId: "u-employer", type: "application", title: "درخواست جدید دریافت شد", body: job ? `${job.title}` : "آگهی جدید", href: "/employer/pipeline", read: false },
  ]);
  revalidatePath("/dashboard");
  revalidatePath("/employer");
  redirect(`/dashboard/applications/${id}?applied=1`);
}

export async function withdrawApplicationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("applicationId"));
  const rows = await db.select().from(applications).where(eq(applications.id, id)).limit(1);
  const app = rows[0];
  if (!app) return;
  await db.update(applications).set({
    status: "withdrawn", stage: "withdrawn", updatedAt: now(),
    timeline: [...app.timeline, { at: now().toISOString(), label: "کاندید از درخواست انصراف داد", by: "کاندید" }],
  }).where(eq(applications.id, id));
  revalidatePath(`/dashboard/applications/${id}`);
  revalidatePath("/dashboard/applications");
  revalidatePath("/dashboard");
}

export async function updateProfileAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const rows = await db.select().from(profiles).where(eq(profiles.userId, viewer.userId)).limit(1);
  const current = rows[0]?.data ?? {};
  const data = {
    ...current,
    firstName: str(formData.get("firstName"), current.firstName ?? ""),
    lastName: str(formData.get("lastName"), current.lastName ?? ""),
    phone: str(formData.get("phone"), current.phone ?? ""),
    email: str(formData.get("email"), current.email ?? ""),
    province: str(formData.get("province"), current.province ?? ""),
    city: str(formData.get("city"), current.city ?? ""),
    profession: str(formData.get("profession"), current.profession ?? ""),
    specialty: str(formData.get("specialty"), current.specialty ?? ""),
    headline: str(formData.get("headline"), current.headline ?? ""),
    summary: str(formData.get("summary"), current.summary ?? ""),
    degree: str(formData.get("degree"), current.degree ?? ""),
    university: str(formData.get("university"), current.university ?? ""),
    graduationYear: str(formData.get("graduationYear"), current.graduationYear ?? ""),
    experienceYears: str(formData.get("experienceYears"), current.experienceYears ?? ""),
    licenseStatus: str(formData.get("licenseStatus"), current.licenseStatus ?? ""),
    licenseNumber: str(formData.get("licenseNumber"), current.licenseNumber ?? ""),
    licenseExpiry: str(formData.get("licenseExpiry"), current.licenseExpiry ?? ""),
    expectedSalary: str(formData.get("expectedSalary"), current.expectedSalary ?? ""),
    availability: str(formData.get("availableFrom"), current.availableFrom ?? ""),
    availableFrom: str(formData.get("availableFrom"), current.availableFrom ?? ""),
    visibility: str(formData.get("visibility"), current.visibility ?? ""),
    skills: list(formData.get("skills")).length ? list(formData.get("skills")) : current.skills ?? [],
    certifications: list(formData.get("certifications")).length ? list(formData.get("certifications")) : current.certifications ?? [],
    clinicalExperience: (() => {
      const collected = formData
        .getAll("clinicalExperience")
        .flatMap((value) => String(value).split(/[\n،]/))
        .map((item) => item.trim())
        .filter(Boolean);
      const unique = [...new Set(collected)];
      return unique.length ? unique : current.clinicalExperience ?? [];
    })(),
    shifts: formData.getAll("shifts").map((s) => String(s)),
    employmentTypes: formData.getAll("employmentTypes").map((s) => String(s)),
    preferredCities: list(formData.get("preferredCities")),
  };
  const fields = [data.firstName, data.lastName, data.phone, data.profession, data.specialty, data.headline, data.summary, data.degree, data.university, data.experienceYears, data.skills?.length, data.certifications?.length, data.clinicalExperience?.length, data.shifts?.length, data.expectedSalary, data.preferredCities?.length, data.licenseNumber];
  const completion = Math.round((fields.filter(Boolean).length / fields.length) * 100);
  await db.insert(profiles).values({ userId: viewer.userId, candidateId: viewer.candidateId ?? "c-1", data, completion, updatedAt: now() })
    .onConflictDoUpdate({ target: profiles.userId, set: { data, completion, updatedAt: now() } });
  if (viewer.candidateId) {
    await db.update(candidates).set({
      name: `${data.firstName} ${data.lastName}`.trim(), headline: data.headline, profession: data.profession,
      specialty: data.specialty, province: data.province, city: data.city, skills: data.skills ?? [],
      certificates: data.certifications ?? [], completion, summary: data.summary, verified: data.licenseStatus === "معتبر",
      preferredShifts: data.shifts ?? [], updatedAt: now(),
    }).where(eq(candidates.id, viewer.candidateId));
  }
  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard/resume");
  revalidatePath("/dashboard");
  redirect("/dashboard/profile?saved=1");
}

export async function createAlertAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  await db.insert(jobAlerts).values({
    id: uid("alert"), userId: viewer.userId, title: str(formData.get("title"), "هشدار شغلی"),
    profession: str(formData.get("profession")), province: str(formData.get("province")),
    employmentType: str(formData.get("employmentType")), frequency: str(formData.get("frequency"), "روزانه"), active: true,
  });
  await db.insert(notifications).values({
    id: uid("ntf"), userId: viewer.userId, type: "job", title: "هشدار شغلی ایجاد شد",
    body: `${str(formData.get("title"), "هشدار جدید")} — اعلان‌ها طبق بازه انتخابی ارسال می‌شود.`, href: "/dashboard/alerts", read: false,
  });
  revalidatePath("/dashboard/alerts");
  revalidatePath("/dashboard");
  redirect("/dashboard/alerts?created=1");
}

export async function toggleAlertAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("alertId"));
  const rows = await db.select().from(jobAlerts).where(eq(jobAlerts.id, id)).limit(1);
  if (!rows[0]) return;
  await db.update(jobAlerts).set({ active: !rows[0].active }).where(eq(jobAlerts.id, id));
  revalidatePath("/dashboard/alerts");
}

export async function deleteAlertAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  await db.delete(jobAlerts).where(eq(jobAlerts.id, str(formData.get("alertId"))));
  revalidatePath("/dashboard/alerts");
}

export async function markNotificationsReadAction(): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  await db.update(notifications).set({ read: true }).where(eq(notifications.userId, viewer.userId));
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/notifications");
  revalidatePath("/employer");
  revalidatePath("/admin");
}

export async function toggleNotificationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("notificationId"));
  const rows = await db.select().from(notifications).where(eq(notifications.id, id)).limit(1);
  if (!rows[0]) return;
  await db.update(notifications).set({ read: !rows[0].read }).where(eq(notifications.id, id));
  revalidatePath("/dashboard/notifications");
  revalidatePath("/dashboard");
}

export async function sendMessageAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const conversationId = str(formData.get("conversationId"));
  const body = str(formData.get("body"));
  if (!body) return;
  await db.insert(messages).values({
    id: uid("msg"), conversationId, senderRole: viewer.role, senderName: viewer.name, body,
  });
  await db.update(conversations).set({ updatedAt: now(), unread: 0 }).where(eq(conversations.id, conversationId));
  revalidatePath("/dashboard/messages");
  revalidatePath("/employer/messages");
}

export async function createJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const orgId = viewer.orgId ?? "org-aria";
  const title = str(formData.get("title"), "آگهی بدون عنوان");
  const status = str(formData.get("status"), "published");
  const id = uid("job");
  await db.insert(jobs).values({
    id, slug: id, title, orgId,
    profession: str(formData.get("profession"), "nurse"),
    specialty: str(formData.get("specialty")),
    province: str(formData.get("province"), "تهران"),
    city: str(formData.get("city"), "تهران"),
    employmentType: str(formData.get("employmentType"), "تمام‌وقت"),
    workShift: str(formData.get("workShift"), "صبح"),
    salaryMin: num(formData.get("salaryMin")) || null,
    salaryMax: num(formData.get("salaryMax")) || null,
    experience: str(formData.get("experience"), "بدون نیاز به سابقه"),
    education: str(formData.get("education"), "کارشناسی"),
    description: str(formData.get("description"), "شرح شغل در حال تکمیل است."),
    responsibilities: list(formData.get("responsibilities")),
    skills: list(formData.get("skills")),
    benefits: list(formData.get("benefits")),
    documents: ["رزومه فارسی", "مدرک تحصیلی", "پروانه حرفه‌ای"],
    urgent: formData.get("urgent") === "on",
    featured: formData.get("featured") === "on",
    status, openings: Math.max(1, num(formData.get("openings"), 1)), views: 0,
    expiresAt: new Date(Date.now() + 30 * 86_400_000),
  });
  await db.insert(notifications).values({
    id: uid("ntf"), userId: viewer.userId, type: "job", title: status === "draft" ? "پیش‌نویس آگهی ذخیره شد" : "آگهی شما منتشر شد",
    body: title, href: "/employer/jobs", read: false,
  });
  revalidatePath("/employer/jobs");
  revalidatePath("/employer");
  revalidatePath("/jobs");
  redirect("/employer/jobs?created=1");
}

export async function updateJobStatusAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("jobId"));
  const action = str(formData.get("action"));
  const rows = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
  const job = rows[0];
  if (!job) return;
  if (action === "duplicate") {
    const newId = uid("job");
    await db.insert(jobs).values({ ...job, id: newId, slug: newId, title: `${job.title} (کپی)`, status: "draft", views: 0, createdAt: now() });
  } else if (action === "delete") {
    await db.delete(jobs).where(eq(jobs.id, id));
  } else {
    const status = action === "pause" ? "paused" : action === "close" ? "closed" : action === "renew" ? "published" : action === "promote" ? "published" : action === "draft" ? "draft" : "published";
    const set: Record<string, unknown> = { status };
    if (action === "renew") set.expiresAt = new Date(Date.now() + 30 * 86_400_000);
    if (action === "promote") set.featured = true;
    await db.update(jobs).set(set).where(eq(jobs.id, id));
  }
  revalidatePath("/employer/jobs");
  revalidatePath(`/employer/jobs/${id}`);
  revalidatePath("/jobs");
}

export async function updateAtsStatusAction(applicationId: string, stage: string): Promise<void> {
  await ensureSeeded();
  const rows = await db.select().from(applications).where(eq(applications.id, applicationId)).limit(1);
  const app = rows[0];
  if (!app) return;
  const labels: Record<string, string> = {
    submitted: "درخواست در مرحله بررسی اولیه قرار گرفت", review: "رزومه در حال بررسی است", shortlisted: "کاندید به لیست کوتاه اضافه شد",
    interview: "دعوت به مصاحبه ارسال شد", evaluated: "ارزیابی مصاحبه ثبت شد", offer: "پیشنهاد همکاری ارسال شد",
    hired: "استخدام نهایی شد", rejected: "درخواست رد شد",
  };
  const status = stage === "evaluated" ? "interviewed" : stage;
  await db.update(applications).set({
    stage, status, updatedAt: now(),
    timeline: [...app.timeline, { at: now().toISOString(), label: labels[stage] ?? "وضعیت به‌روزرسانی شد", by: "تیم جذب" }],
  }).where(eq(applications.id, applicationId));
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-candidate", type: "application", title: labels[stage] ?? "وضعیت درخواست تغییر کرد",
    body: "برای مشاهده جزئیات به صفحه درخواست مراجعه کنید", href: `/dashboard/applications/${applicationId}`, read: false,
  });
  revalidatePath("/employer/pipeline");
  revalidatePath("/employer/applications");
  revalidatePath(`/employer/applications/${applicationId}`);
  revalidatePath("/dashboard/applications");
  revalidatePath("/dashboard");
}

export async function saveCandidateEvaluationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("applicationId"));
  await db.update(applications).set({
    recruiterNote: str(formData.get("note")), rating: num(formData.get("rating")), assignedTo: str(formData.get("assignedTo")), updatedAt: now(),
  }).where(eq(applications.id, id));
  revalidatePath(`/employer/applications/${id}`);
  revalidatePath("/employer/applications");
  redirect(`/employer/applications/${id}?evaluated=1`);
}

export async function scheduleInterviewAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const applicationId = str(formData.get("applicationId"));
  const rows = await db.select().from(applications).where(eq(applications.id, applicationId)).limit(1);
  const app = rows[0];
  if (!app) return;
  const dateValue = str(formData.get("date"));
  const timeValue = str(formData.get("time"), "10:00");
  const scheduledAt = dateValue ? new Date(`${dateValue}T${timeValue}:00`) : new Date(Date.now() + 3 * 86_400_000);
  await db.insert(interviews).values({
    id: uid("int"), applicationId, orgId: "org-aria", candidateId: app.candidateId, scheduledAt,
    mode: str(formData.get("mode"), "حضوری"), location: str(formData.get("location"), "تهران، سعادت‌آباد"), interviewer: str(formData.get("interviewer"), "مریم رضایی"),
    status: "scheduled", notes: str(formData.get("notes")),
  });
  await db.update(applications).set({
    status: "interview", stage: "interview", updatedAt: now(),
    timeline: [...app.timeline, { at: now().toISOString(), label: "مصاحبه زمان‌بندی شد", by: "تیم جذب" }],
  }).where(eq(applications.id, applicationId));
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-candidate", type: "interview", title: "دعوت به مصاحبه", body: `مصاحبه در تاریخ ${scheduledAt.toLocaleDateString("fa-IR")}`, href: "/dashboard/interviews", read: false,
  });
  revalidatePath("/employer/interviews");
  revalidatePath("/employer/pipeline");
  revalidatePath(`/employer/applications/${applicationId}`);
  revalidatePath("/dashboard/interviews");
  redirect("/employer/interviews?created=1");
}

export async function verifyOrganizationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const orgId = str(formData.get("orgId"));
  const decision = str(formData.get("decision"), "verified");
  const verified = decision === "verified";
  await db.update(organizations).set({ verified, verificationStatus: decision }).where(eq(organizations.id, orgId));
  const orgRows = await db.select().from(organizations).where(eq(organizations.id, orgId)).limit(1);
  await db.insert(auditLogs).values({
    id: uid("log"), actor: "زهرا نیک‌نام", actorRole: "مدیر احراز هویت",
    action: verified ? "احراز هویت سازمان تأیید شد" : decision === "rejected" ? "احراز هویت سازمان رد شد" : "مدارک بیشتری درخواست شد",
    entity: orgRows[0]?.name ?? orgId, level: verified ? "success" : "warning",
  });
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-employer", type: "verify",
    title: verified ? "احراز هویت سازمان تأیید شد" : "نتیجه بررسی احراز هویت اعلام شد",
    body: orgRows[0]?.name ?? "", href: "/employer/organization", read: false,
  });
  revalidatePath("/admin/verification");
  revalidatePath("/admin/organizations");
  revalidatePath("/organizations");
  revalidatePath("/employer/organization");
  redirect(`/admin/verification?done=${decision}&org=${orgId}`);
}

export async function moderateJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("jobId"));
  const decision = str(formData.get("decision"), "approved");
  const status = decision === "approved" ? "published" : decision === "rejected" ? "rejected" : "paused";
  await db.update(jobs).set({ status }).where(eq(jobs.id, id));
  await db.insert(auditLogs).values({
    id: uid("log"), actor: "رضا مؤمنی", actorRole: "ناظر آگهی",
    action: decision === "approved" ? "آگهی تأیید شد" : decision === "rejected" ? "آگهی رد شد" : "آگهی به حالت توقف درآمد",
    entity: id, level: decision === "approved" ? "success" : "warning",
  });
  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  redirect("/admin/jobs?moderated=1");
}

export async function subscribePlanAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const orgId = viewer.orgId ?? "org-aria";
  const plan = str(formData.get("plan"), "professional");
  const price = num(formData.get("price"));
  const planName = str(formData.get("planName"), "کارفرمای حرفه‌ای");
  await db.update(organizations).set({ plan }).where(eq(organizations.id, orgId));
  await db.insert(invoices).values({
    id: uid("inv"), orgId, number: `MJ-۱۴۰۵-${Math.floor(1000 + Math.random() * 8999)}`, plan: planName,
    amount: price, status: "پرداخت شده",
  });
  await db.insert(notifications).values({
    id: uid("ntf"), userId: viewer.userId, type: "billing", title: "اشتراک شما فعال شد", body: `${planName} — مبلغ ${price.toLocaleString("fa-IR")} تومان`, href: "/employer/subscription", read: false,
  });
  revalidatePath("/employer/subscription");
  revalidatePath("/employer/billing");
  revalidatePath("/employer");
  redirect("/employer/subscription?upgraded=1");
}

export async function addTeamMemberAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  await db.insert(teamMembers).values({
    id: uid("tm"), orgId: "org-aria", name: str(formData.get("name"), "عضو جدید"),
    email: str(formData.get("email"), "member@aria-hospital.ir"), role: str(formData.get("role"), "کارشناس جذب"),
    permission: str(formData.get("permission"), "مشاهده و بررسی"), status: "دعوت‌شده",
  });
  revalidatePath("/employer/team");
  redirect("/employer/team?invited=1");
}

export async function toggleTeamMemberAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("memberId"));
  const rows = await db.select().from(teamMembers).where(eq(teamMembers.id, id)).limit(1);
  if (!rows[0]) return;
  await db.update(teamMembers).set({ status: rows[0].status === "فعال" ? "غیرفعال" : "فعال" }).where(eq(teamMembers.id, id));
  revalidatePath("/employer/team");
}

export async function updateOrganizationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const orgId = viewer.orgId ?? "org-aria";
  await db.update(organizations).set({
    name: str(formData.get("name"), "بیمارستان تخصصی آریا"),
    about: str(formData.get("about"), ""), phone: str(formData.get("phone")), email: str(formData.get("email")),
    website: str(formData.get("website")), address: str(formData.get("address")),
    province: str(formData.get("province"), "تهران"), city: str(formData.get("city"), "تهران"),
  }).where(eq(organizations.id, orgId));
  revalidatePath("/employer/organization");
  revalidatePath("/organizations");
  redirect("/employer/organization?saved=1");
}

export async function requestOrganizationVerificationAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const orgId = str(formData.get("orgId"), viewer.orgId ?? "org-aria");
  await db.update(organizations).set({ verificationStatus: "pending" }).where(eq(organizations.id, orgId));
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-admin", type: "verify", title: "درخواست احراز هویت جدید", body: str(formData.get("name"), "سازمان"), href: "/admin/verification", read: false,
  });
  revalidatePath("/employer/organization");
  revalidatePath("/admin/verification");
  redirect("/employer/organization?requested=1");
}

export async function uploadDocumentAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  await db.insert(documents).values({
    id: uid("doc"), userId: viewer.userId, name: str(formData.get("name"), "سند جدید"),
    kind: str(formData.get("kind"), "مدرک تحصیلی"), status: "در انتظار بررسی", size: "۴۸۰ کیلوبایت",
    issuedAt: str(formData.get("issuedAt")), expiresAt: str(formData.get("expiresAt")),
  });
  revalidatePath("/dashboard/documents");
  revalidatePath("/dashboard");
  redirect("/dashboard/documents?uploaded=1");
}

export async function enrollCourseAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const slug = str(formData.get("slug"));
  await db.insert(notifications).values({
    id: uid("ntf"), userId: viewer.userId, type: "academy", title: "ثبت‌نام دوره انجام شد",
    body: str(formData.get("title"), "دوره آموزشی"), href: `/academy/${slug}`, read: false,
  });
  redirect(`/academy/${slug}?enrolled=1`);
}

export async function updateConsentAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  const visibility = str(formData.get("visibility"), "نمایش برای کارفرمایان احراز هویت‌شده");
  const consent = formData.get("talentPool") === "on";
  if (viewer.candidateId) {
    await db.update(candidates).set({ consentTalentPool: consent }).where(eq(candidates.id, viewer.candidateId));
  }
  const rows = await db.select().from(profiles).where(eq(profiles.userId, viewer.userId)).limit(1);
  if (rows[0]) {
    await db.update(profiles).set({ data: { ...rows[0].data, visibility }, updatedAt: now() }).where(eq(profiles.userId, viewer.userId));
  }
  revalidatePath("/dashboard/settings");
}

export async function requestAccountDeletionAction(): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  await db.insert(notifications).values({
    id: uid("ntf"), userId: viewer.userId, type: "system", title: "درخواست حذف حساب ثبت شد",
    body: "درخواست شما در صف بررسی قرار گرفت. تا ۷۲ ساعت آینده نتیجه اعلام می‌شود.", href: "/dashboard/settings", read: false,
  });
  revalidatePath("/dashboard/settings");
}

export async function contactAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-admin", type: "support", title: "پیام جدید از فرم تماس",
    body: `${str(formData.get("name"), "کاربر")} — ${str(formData.get("subject"), "موضوع نامشخص")}`, href: "/admin/support", read: false,
  });
  redirect("/contact?sent=1");
}

export async function newsletterAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-admin", type: "newsletter", title: "عضویت جدید خبرنامه",
    body: str(formData.get("email"), "ایمیل"), href: "/admin/reports", read: false,
  });
  redirect("/?subscribed=1");
}

export async function updateCandidateConsentAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const candidateId = str(formData.get("candidateId"));
  const value = formData.get("consent") === "on";
  await db.update(candidates).set({ consentTalentPool: value }).where(eq(candidates.id, candidateId));
  revalidatePath("/employer/talent");
  revalidatePath("/dashboard/settings");
}

export async function reportJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const viewer = await getViewer();
  await db.insert(notifications).values({
    id: uid("ntf"), userId: "u-admin", type: "moderation", title: "گزارش جدید آگهی",
    body: `${str(formData.get("reason"), "دلیل نامشخص")} — ${str(formData.get("details"), "بدون توضیح")}`,
    href: "/admin/jobs", read: false,
  });
  await db.insert(auditLogs).values({
    id: uid("log"), actor: viewer.name, actorRole: "کاربر", action: `گزارش آگهی: ${str(formData.get("reason"), "نامشخص")}`,
    entity: str(formData.get("jobId")), level: "warning",
  });
  redirect(`/jobs/${str(formData.get("jobId"))}?reported=1`);
}

export async function updateApplicationStageByJobAction(formData: FormData): Promise<void> {
  const applicationId = str(formData.get("applicationId"));
  const stage = str(formData.get("stage"), "review");
  await updateAtsStatusAction(applicationId, stage);
}

export async function updateJobAction(formData: FormData): Promise<void> {
  await ensureSeeded();
  const id = str(formData.get("jobId"));
  await db.update(jobs).set({
    title: str(formData.get("title"), "آگهی استخدام"),
    profession: str(formData.get("profession"), "nurse"),
    specialty: str(formData.get("specialty")),
    province: str(formData.get("province"), "تهران"),
    city: str(formData.get("city"), "تهران"),
    employmentType: str(formData.get("employmentType"), "تمام‌وقت"),
    workShift: str(formData.get("workShift"), "صبح"),
    salaryMin: num(formData.get("salaryMin")) || null,
    salaryMax: num(formData.get("salaryMax")) || null,
    experience: str(formData.get("experience"), "بدون نیاز به سابقه"),
    education: str(formData.get("education"), "کارشناسی"),
    description: str(formData.get("description"), ""),
    responsibilities: list(formData.get("responsibilities")),
    skills: list(formData.get("skills")),
    benefits: list(formData.get("benefits")),
    urgent: formData.get("urgent") === "on",
    featured: formData.get("featured") === "on",
    openings: Math.max(1, num(formData.get("openings"), 1)),
    status: str(formData.get("status"), "published"),
  }).where(eq(jobs.id, id));
  await db.insert(auditLogs).values({
    id: uid("log"), actor: "مریم رضایی", actorRole: "کارفرما", action: "آگهی ویرایش شد", entity: str(formData.get("title"), id), level: "info",
  });
  revalidatePath("/employer/jobs");
  revalidatePath(`/employer/jobs/${id}`);
  revalidatePath("/jobs");
  redirect(`/employer/jobs/${id}?saved=1`);
}
