export const faNumber = (value: number | string | null | undefined): string => {
  const n = typeof value === "string" ? Number(value) : value;
  if (n === null || n === undefined || Number.isNaN(n)) return "—";
  return new Intl.NumberFormat("fa-IR").format(n);
};

export const faPrice = (millions: number | null | undefined): string => {
  if (millions === null || millions === undefined) return "توافقی";
  return `${faNumber(millions)} میلیون تومان`;
};

export const faSalaryRange = (min?: number | null, max?: number | null): string => {
  if (!min && !max) return "حقوق توافقی";
  if (min && max) return `${faNumber(min)} تا ${faNumber(max)} میلیون تومان`;
  if (min) return `از ${faNumber(min)} میلیون تومان`;
  return `تا ${faNumber(max!)} میلیون تومان`;
};

const FA_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];

export const faDate = (input: Date | string | null | undefined): string => {
  if (!input) return "—";
  const d = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) return "—";
  return `${faNumber(d.getDate())} ${FA_MONTHS[d.getMonth()]} ${faNumber(d.getFullYear())}`;
};

export const faShortDate = (input: Date | string | null | undefined): string => {
  if (!input) return "—";
  const d = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "long" }).format(d);
};

export const relativeDays = (input: Date | string | null | undefined): string => {
  if (!input) return "—";
  const d = typeof input === "string" ? new Date(input) : input;
  const diff = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (diff <= 0) return "امروز";
  if (diff === 1) return "دیروز";
  if (diff < 30) return `${faNumber(diff)} روز پیش`;
  return faDate(d);
};

export const daysLeft = (input: Date | string | null | undefined): number => {
  if (!input) return 0;
  const d = typeof input === "string" ? new Date(input) : input;
  return Math.max(0, Math.ceil((d.getTime() - Date.now()) / 86_400_000));
};

export const initials = (name: string): string =>
  name
    .replace(/^(دکتر|خانم|آقای)\s+/u, "")
    .split(" ")
    .slice(0, 2)
    .map((part) => part.trim().charAt(0))
    .join("");

export const slugify = (value: string): string =>
  value
    .trim()
    .replace(/[\s/]+/g, "-")
    .replace(/[?؟#]/g, "")
    .toLowerCase();

export const num = (value: FormDataEntryValue | null, fallback = 0): number => {
  const parsed = Number(String(value ?? "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const str = (value: FormDataEntryValue | null, fallback = ""): string =>
  typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;

export const list = (value: FormDataEntryValue | null): string[] =>
  typeof value === "string" && value.trim().length > 0
    ? value.split(/[,،\n]/).map((item) => item.trim()).filter(Boolean)
    : [];
