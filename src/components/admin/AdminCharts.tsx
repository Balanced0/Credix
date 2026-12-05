"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatBDT } from "@/lib/format-bdt";
import {
  MOCK_FUNDING_PROGRESS_CHART,
  MOCK_REPAYMENT_PERFORMANCE,
  MOCK_SHIELD_UTILISATION,
} from "@/mock";
import { InfoIcon } from "../Icons";
import { useTheme } from "../ThemeProvider";

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

function useChartColors() {
  const { theme } = useTheme();
  if (theme === "dark") {
    return {
      grid: "#232B27",
      axis: "#A8B3AC",
      tooltipBg: "#151B18",
      tooltipBorder: "#313B36",
      tooltipText: "#EDF0ED",
      green: "#58D69B",
      navy: "#9BBCE0",
      brass: "#EAA94D",
      danger: "#F97B72",
      trackRemaining: "#313B36",
    };
  }
  return {
    grid: "#E4E1D8",
    axis: "#4E5852",
    tooltipBg: "#FFFFFF",
    tooltipBorder: "#CCC7BC",
    tooltipText: "#161B18",
    green: "#0E5A46",
    navy: "#182B40",
    brass: "#8F4F0C",
    danger: "#B42318",
    trackRemaining: "#858E88",
  };
}

export function RepaymentPerformanceChart() {
  const mounted = useMounted();
  const colors = useChartColors();

  return (
    <div
      className="border p-5 space-y-3"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-default)",
        borderRadius: "var(--radius-md)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
            Monthly installments: on-time vs. late vs. overdue
          </h3>
          <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
            Installment count by monthly collection window (Jul to Dec 2026)
          </p>
        </div>
        <DemoBadge />
      </div>

      <div className="w-full h-[260px] min-w-0">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={MOCK_REPAYMENT_PERFORMANCE}
              margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis
                dataKey="month"
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  color: colors.tooltipText,
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar
                dataKey="onTimeCount"
                name="On-time"
                fill={colors.green}
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="lateCount"
                name="Late (1-7d)"
                fill={colors.brass}
                radius={[3, 3, 0, 0]}
              />
              <Bar
                dataKey="overdueCount"
                name="Overdue (8d+)"
                fill={colors.danger}
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartPlaceholder label="Loading repayment performance chart..." />
        )}
      </div>
    </div>
  );
}

export function FundingProgressChart() {
  const mounted = useMounted();
  const colors = useChartColors();

  return (
    <div
      className="border p-5 space-y-3"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-default)",
        borderRadius: "var(--radius-md)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: "var(--ink-primary)" }}>
            Open loan requests: funded vs. remaining BDT
          </h3>
          <p className="text-xs" style={{ color: "var(--ink-secondary)" }}>
            Current fractional commitment progress across the 7 open requests
          </p>
        </div>
        <DemoBadge />
      </div>

      <div className="w-full h-[260px] min-w-0">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={MOCK_FUNDING_PROGRESS_CHART}
              margin={{ top: 8, right: 8, left: 4, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis
                dataKey="loanId"
                tick={{ fill: colors.axis, fontSize: 11 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: colors.axis, fontSize: 11 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
                tickFormatter={(v: number) =>
                  v >= 1_00_000
                    ? formatBDT(v, { compact: true })
                    : formatBDT(v)
                }
              />
              <Tooltip
                formatter={(value) => formatBDT(Number(value ?? 0))}
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  color: colors.tooltipText,
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar
                dataKey="fundedBDT"
                name="Funded (৳)"
                stackId="funding"
                fill={colors.green}
              />
              <Bar
                dataKey="remainingBDT"
                name="Remaining (৳)"
                stackId="funding"
                fill={colors.navy}
                radius={[3, 3, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartPlaceholder label="Loading funding progress chart..." />
        )}
      </div>
    </div>
  );
}

export function ShieldUtilisationChart() {
  const mounted = useMounted();
  const colors = useChartColors();

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold" style={{ color: "var(--ink-primary)" }}>
          Reserve balance vs. claims paid over time (Jul to Dec 2026)
        </p>
        <DemoBadge />
      </div>

      <div className="w-full h-[220px] min-w-0">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <ComposedChart
              data={MOCK_SHIELD_UTILISATION}
              margin={{ top: 8, right: 8, left: 4, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
              <XAxis
                dataKey="month"
                tick={{ fill: colors.axis, fontSize: 12 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: colors.axis, fontSize: 11 }}
                axisLine={{ stroke: colors.grid }}
                tickLine={false}
                tickFormatter={(v: number) => formatBDT(v)}
              />
              <Tooltip
                formatter={(value) => formatBDT(Number(value ?? 0))}
                contentStyle={{
                  backgroundColor: colors.tooltipBg,
                  borderColor: colors.tooltipBorder,
                  color: colors.tooltipText,
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar
                dataKey="claimsPaidBDT"
                name="Claims paid (৳)"
                fill={colors.danger}
                radius={[3, 3, 0, 0]}
              />
              <Line
                type="monotone"
                dataKey="reserveBalanceBDT"
                name="Reserve balance (৳)"
                stroke={colors.navy}
                strokeWidth={2.25}
                dot={{ r: 3.5, fill: colors.navy }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        ) : (
          <ChartPlaceholder label="Loading Shield Fund utilisation chart..." />
        )}
      </div>
    </div>
  );
}

function DemoBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium shrink-0"
      style={{
        backgroundColor: "var(--status-info-tint)",
        color: "var(--status-info-ink)",
        borderRadius: "var(--radius-xs)",
      }}
    >
      <InfoIcon className="h-3.5 w-3.5" />
      Demo data
    </span>
  );
}

function ChartPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center border text-xs"
      style={{
        backgroundColor: "var(--bg-subtle)",
        color: "var(--ink-secondary)",
        borderColor: "var(--border-subtle)",
        borderRadius: "var(--radius-sm)",
      }}
    >
      {label}
    </div>
  );
}
