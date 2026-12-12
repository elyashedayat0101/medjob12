import { Bookmark } from "lucide-react";
import { toggleSaveJobAction } from "@/lib/actions";
import { cn } from "@/components/ui/primitives";

export function SaveJobButton({ jobId, saved, compact = false }: { jobId: string; saved: boolean; compact?: boolean }) {
  return (
    <form action={toggleSaveJobAction}>
      <input type="hidden" name="jobId" value={jobId} />
      <button
        type="submit"
        aria-label={saved ? "حذف از ذخیره‌شده‌ها" : "ذخیره فرصت شغلی"}
        aria-pressed={saved}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1.5 text-[11px] font-semibold transition-colors",
          saved ? "border-teal-200 bg-teal-50 text-teal-600" : "border-line bg-white text-muted hover:border-teal-200 hover:text-teal",
        )}
      >
        <Bookmark className={cn("size-3.5", saved && "fill-teal-600")} />
        {compact ? null : saved ? "ذخیره شد" : "ذخیره"}
      </button>
    </form>
  );
}
