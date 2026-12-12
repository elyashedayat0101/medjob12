import { History, ShieldCheck, UserPlus, Users } from "lucide-react";
import { Alert, Badge, Button, Field, Input, PageHeader, Select, Table, Td } from "@/components/ui/primitives";
import { SectionCard } from "@/components/dashboard-shell";
import { Modal } from "@/components/ui/interactive";
import { addTeamMemberAction, toggleTeamMemberAction } from "@/lib/actions";
import { getTeam } from "@/lib/queries";
import { getViewer } from "@/lib/session";
import { faNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

const PERMISSIONS = [
  { role: "مدیر جذب", access: "دسترسی کامل به آگهی‌ها، متقاضیان، ATS و گزارش‌ها" },
  { role: "کارشناس جذب", access: "مشاهده و بررسی درخواست‌ها، تغییر وضعیت و یادداشت" },
  { role: "هماهنگ‌کننده مصاحبه", access: "زمان‌بندی مصاحبه و پیام با کاندید" },
  { role: "مدیر منابع انسانی", access: "مشاهده گزارش‌ها و پیشنهاد نهایی" },
];

export default async function EmployerTeamPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const invited = (Array.isArray(sp.invited) ? sp.invited[0] : sp.invited) === "1";
  const viewer = await getViewer();
  const team = await getTeam(viewer.orgId ?? "org-aria");
  return (
    <div>
      <PageHeader title="اعضای تیم جذب" description="مدیریت نقش‌ها و سطوح دسترسی؛ هر عضو مطابق مجوز خود به اطلاعات کاندیدها دسترسی دارد." breadcrumbs={[{ label: "پنل کارفرما", href: "/employer" }, { label: "اعضای تیم" }]}
        action={<Modal trigger={<Button size="sm"><UserPlus className="size-3.5" /> دعوت عضو جدید</Button>} title="دعوت عضو تیم" description="دعوت‌نامه نمایشی است و عضو در فهرست اضافه می‌شود.">
          <form action={addTeamMemberAction} className="space-y-3">
            <Field label="نام و نام خانوادگی" required htmlFor="name"><Input id="name" name="name" required placeholder="مثال: سعید امینی" /></Field>
            <Field label="ایمیل سازمانی" required htmlFor="email"><Input id="email" name="email" type="email" required dir="ltr" placeholder="name@hospital.ir" /></Field>
            <Field label="نقش" htmlFor="role"><Select id="role" name="role">{PERMISSIONS.map((p) => <option key={p.role} value={p.role}>{p.role}</option>)}</Select></Field>
            <Field label="سطح دسترسی" htmlFor="permission"><Select id="permission" name="permission"><option>مشاهده و بررسی</option><option>دسترسی کامل</option><option>مصاحبه و پیام</option><option>مشاهده گزارش‌ها</option></Select></Field>
            <Button type="submit" className="w-full">ارسال دعوت‌نامه</Button>
          </form>
        </Modal>} />
      {invited ? <div className="mb-3"><Alert tone="success" title="دعوت‌نامه عضو جدید ثبت شد">عضو با وضعیت «دعوت‌شده» به فهرست تیم اضافه شد.</Alert></div> : null}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="surface-card p-3"><p className="text-[10px] text-muted">اعضای فعال</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(team.filter((t) => t.status === "فعال").length)}</p></div>
        <div className="surface-card p-3"><p className="text-[10px] text-muted">دعوت‌های در انتظار</p><p className="mt-1 text-lg font-extrabold text-navy">{faNumber(team.filter((t) => t.status !== "فعال").length)}</p></div>
        <div className="surface-card p-3"><p className="text-[10px] text-muted">محدودیت پلن</p><p className="mt-1 text-lg font-extrabold text-navy">۵ عضو</p></div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <SectionCard title="اعضای تیم" description="می‌توانید وضعیت هر عضو را فعال یا غیرفعال کنید.">
          <Table head={["نام", "ایمیل", "نقش", "سطح دسترسی", "وضعیت", ""]}>
            {team.map((member) => (
              <tr key={member.id}>
                <Td className="inline-flex items-center gap-2 font-semibold text-navy"><span className="grid size-7 place-items-center rounded-full bg-navy-50 text-[9px] font-bold text-navy">{member.name.slice(0, 2)}</span>{member.name}</Td>
                <Td><span dir="ltr">{member.email}</span></Td>
                <Td>{member.role}</Td>
                <Td>{member.permission}</Td>
                <Td><Badge tone={member.status === "فعال" ? "success" : "warning"}>{member.status}</Badge></Td>
                <Td><form action={toggleTeamMemberAction}><input type="hidden" name="memberId" value={member.id} /><Button type="submit" size="sm" variant="outline">{member.status === "فعال" ? "غیرفعال" : "فعال"}</Button></form></Td>
              </tr>
            ))}
          </Table>
        </SectionCard>
        <div className="space-y-3">
          <SectionCard title="مرزهای دسترسی" description="کنترل دسترسی سازمانی">
            <div className="space-y-1.5">{PERMISSIONS.map((p) => <div key={p.role} className="rounded-lg border border-line p-2"><p className="inline-flex items-center gap-1 text-[10.5px] font-bold text-navy"><ShieldCheck className="size-3 text-teal" />{p.role}</p><p className="mt-0.5 text-[9.5px] leading-4 text-muted">{p.access}</p></div>)}</div>
          </SectionCard>
          <SectionCard title="تاریخچه تغییرات دسترسی" description="">
            <div className="space-y-1.5 text-[10px] text-muted">
              <p className="inline-flex items-center gap-1"><History className="size-3" /> ۲ روز پیش — دسترسی سعید امینی به بررسی تغییر کرد</p>
              <p className="inline-flex items-center gap-1"><History className="size-3" /> ۶ روز پیش — عضو جدید دعوت شد</p>
              <p className="inline-flex items-center gap-1"><Users className="size-3" /> ۱۲ روز پیش — نقش مدیر جذب ایجاد شد</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
