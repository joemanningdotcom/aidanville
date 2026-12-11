import {
  MAX_HOURLY_VALUE,
  MAX_HOURS_PER_WEEK,
  WEEKS_PER_YEAR,
  timeSaverChores,
  type TimeSaverChoreId,
} from "@/config/ai-time-saver";

/** Hours are stored as tenths so 3.5 is 35 and totals match the rounded shares. */
export type ChoreEstimate = {
  id: TimeSaverChoreId;
  label: string;
  sharePercent: number;
  hoursTenths: number;
  backTenths: number;
};

export type TimeSaverEstimate = {
  chores: ChoreEstimate[];
  enteredTenths: number;
  weekTenths: number;
  yearTenths: number;
  dollarsPerWeek: number | null;
  dollarsPerYear: number | null;
  heavyWeek: boolean;
};

const hourFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const dollarFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const rateFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function parseBoundedNumber(raw: string, max: number): number {
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed === ".") return 0;
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return 0;
  return clamp(value, 0, max);
}

export function snapHalfHour(value: number): number {
  return clamp(Math.round(value * 2) / 2, 0, MAX_HOURS_PER_WEEK);
}

export function formatHourInput(value: number): string {
  const snapped = snapHalfHour(value);
  return Number.isInteger(snapped) ? String(snapped) : snapped.toFixed(1);
}

export function formatRateInput(value: number): string {
  const cents = Math.round(clamp(value, 0, MAX_HOURLY_VALUE) * 100);
  const dollars = cents / 100;
  if (cents % 100 === 0) return String(dollars);
  if (cents % 10 === 0) return dollars.toFixed(1);
  return dollars.toFixed(2);
}

export function formatHoursFromTenths(tenths: number): string {
  return hourFormat.format(tenths / 10);
}

export function hourUnitFromTenths(tenths: number): string {
  return tenths === 10 ? "hour" : "hours";
}

export function formatDollars(value: number): string {
  return dollarFormat.format(value);
}

export function formatRate(value: number): string {
  return rateFormat.format(value);
}

export function estimateTimeSaved(
  hoursById: Readonly<Record<TimeSaverChoreId, number>>,
  hourlyValue: number | null,
): TimeSaverEstimate {
  const chores: ChoreEstimate[] = timeSaverChores.map((chore) => {
    const hours = clamp(hoursById[chore.id] ?? 0, 0, MAX_HOURS_PER_WEEK);
    const hoursTenths = Math.round(hours * 10);
    const backTenths = Math.round((hoursTenths * chore.sharePercent) / 100);
    return {
      id: chore.id,
      label: chore.label,
      sharePercent: chore.sharePercent,
      hoursTenths,
      backTenths,
    };
  });

  const enteredTenths = chores.reduce((sum, chore) => sum + chore.hoursTenths, 0);
  const weekTenths = chores.reduce((sum, chore) => sum + chore.backTenths, 0);
  const yearTenths = weekTenths * WEEKS_PER_YEAR;
  const showDollars = hourlyValue !== null && hourlyValue > 0 && weekTenths > 0;
  const cents = showDollars ? Math.round(hourlyValue * 100) : 0;

  return {
    chores,
    enteredTenths,
    weekTenths,
    yearTenths,
    dollarsPerWeek: showDollars ? Math.round((weekTenths * cents) / 1000) : null,
    dollarsPerYear: showDollars ? Math.round((yearTenths * cents) / 1000) : null,
    heavyWeek: enteredTenths > 800,
  };
}

export function estimateSummary(
  estimate: TimeSaverEstimate,
  hourlyValue: number | null,
): string {
  const week = formatHoursFromTenths(estimate.weekTenths);
  const weekUnit = hourUnitFromTenths(estimate.weekTenths);
  const year = formatHoursFromTenths(estimate.yearTenths);
  const yearUnit = hourUnitFromTenths(estimate.yearTenths);
  let text = `Rough estimate. About ${week} ${weekUnit} a week, and about ${year} ${yearUnit} a year.`;

  if (
    estimate.dollarsPerWeek !== null &&
    estimate.dollarsPerYear !== null &&
    hourlyValue !== null &&
    hourlyValue > 0
  ) {
    text += ` At ${formatRate(hourlyValue)} an hour, about ${formatDollars(estimate.dollarsPerWeek)} a week and about ${formatDollars(estimate.dollarsPerYear)} a year.`;
  }

  return `${text} Not a quote, and not a promise.`;
}
