"use client";

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { faNumber } from "@/lib/format";

const axisStyle = { fontSize: 11, fontFamily: "Vazirmatn, sans-serif", fill: "#6b7f93" };
const fmt = (label: string) => (value: unknown) => [`${faNumber(Number(value))}`, label] as [string, string];
const fmtValue = (label: string) => (value: unknown) => [`${faNumber(Number(value))} ${label}`, label] as [string, string];
const tooltipStyle = {
  borderRadius: 12, border: "1px solid #e3e9f0", fontFamily: "Vazirmatn, sans-serif",
  fontSize: 12, direction: "rtl" as const, boxShadow: "0 12px 32px -18px rgba(15,35,56,.22)",
};

export function SalaryBars({ data }: { data: { name: string; median: number; min: number; max: number }[] }) {
  return (
    <div className="h-72 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" vertical={false} />
          <XAxis dataKey="name" tick={axisStyle} reversed interval={0} angle={-18} textAnchor="end" height={56} />
          <YAxis tick={axisStyle} orientation="right" tickFormatter={(v: number) => faNumber(v)} />
          <Tooltip contentStyle={tooltipStyle} formatter={fmtValue("میلیون تومان")} />
          <Bar dataKey="median" fill="#0e7c7b" radius={[8, 8, 0, 0]} maxBarSize={26} name="میانه حقوق" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendArea({ data, keys }: { data: Record<string, string | number>[]; keys: { key: string; label: string; color: string }[] }) {
  return (
    <div className="h-72 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <defs>
            {keys.map((k) => (
              <linearGradient key={k.key} id={`grad-${k.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={k.color} stopOpacity={0.24} />
                <stop offset="100%" stopColor={k.color} stopOpacity={0.02} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" vertical={false} />
          <XAxis dataKey="month" tick={axisStyle} reversed />
          <YAxis tick={axisStyle} orientation="right" tickFormatter={(v: number) => faNumber(v)} />
          <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [`${faNumber(Number(value))}`, String(name ?? "")] as [string, string]} />
          <Legend wrapperStyle={{ ...axisStyle, direction: "rtl" }} />
          {keys.map((k) => (
            <Area key={k.key} type="monotone" dataKey={k.key} name={k.label} stroke={k.color} strokeWidth={2} fill={`url(#grad-${k.key})`} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Donut({ data, colors = ["#0b2545", "#0e7c7b", "#b99450", "#b3372f", "#18794e"] }: { data: { name: string; value: number }[]; colors?: string[] }) {
  return (
    <div className="h-56 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={3} stroke="none">
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => [`${faNumber(Number(value))} مورد`, String(name ?? "")] as [string, string]} />
          <Legend wrapperStyle={{ ...axisStyle, direction: "rtl" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ApplicationsLine({ data }: { data: { label: string; value: number }[] }) {
  return (
    <div className="h-56 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" vertical={false} />
          <XAxis dataKey="label" tick={axisStyle} reversed />
          <YAxis tick={axisStyle} orientation="right" tickFormatter={(v: number) => faNumber(v)} allowDecimals={false} />
          <Tooltip contentStyle={tooltipStyle} formatter={fmt("درخواست")} />
          <Line type="monotone" dataKey="value" stroke="#0b2545" strokeWidth={2.5} dot={{ r: 3, fill: "#0e7c7b", strokeWidth: 0 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HorizontalBars({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-64 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 12, left: 12, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" horizontal={false} />
          <XAxis type="number" tick={axisStyle} reversed tickFormatter={(v: number) => faNumber(v)} />
          <YAxis type="category" dataKey="name" tick={axisStyle} orientation="right" width={78} />
          <Tooltip contentStyle={tooltipStyle} formatter={fmt("شاخص تقاضا")} />
          <Bar dataKey="value" fill="#0b2545" radius={[0, 8, 8, 0]} maxBarSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
