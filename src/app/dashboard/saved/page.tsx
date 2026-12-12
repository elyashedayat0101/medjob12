import { Bookmark, Search } from "lucide-react";
import { Button, EmptyState, JobCard, PageHeader } from "@/components/ui/primitives";
import { SaveJobButton } from "@/components/save-job-button";
import { getSavedJobs } from "@/lib/queries";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function SavedJobsPage() {
  const viewer = await getViewer();
  const saved = await getSavedJobs(viewer.userId);
  return (
    <div>
      <PageHeader title="فرصت‌های ذخیره‌شده" description="آگهی‌هایی که برای بررسی بعدی ذخیره کرده‌اید. حذف و افزودن آنی است." breadcrumbs={[{ label: "پنل کارجو", href: "/dashboard" }, { label: "ذخیره‌شده‌ها" }]} action={<Button href="/jobs" size="sm"><Search className="size-3.5" /> جستجوی بیشتر</Button>} />
      {saved.length === 0 ? (
        <EmptyState title="هنوز فرصتی ذخیره نکرده‌اید" description="در صفحه جستجو، کنار هر آگهی دکمه ذخیره را بزنید تا در این بخش نمایش داده شود." icon={<Bookmark className="size-5" />} action={<Button href="/jobs" size="sm">مشاهده فرصت‌ها</Button>} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {saved.map(({ job, org }) => <JobCard key={job.id} job={job} org={org} saved saveForm={<SaveJobButton jobId={job.id} saved compact />} />)}
        </div>
      )}
    </div>
  );
}
