"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import {
  MAX_HOURLY_VALUE,
  MAX_HOURS_PER_WEEK,
  aiTimeSaver,
  timeSaverChores,
  type TimeSaverChoreId,
} from "@/config/ai-time-saver";
import {
  estimateSummary,
  estimateTimeSaved,
  formatDollars,
  formatHourInput,
  formatHoursFromTenths,
  formatRate,
  formatRateInput,
  hourUnitFromTenths,
  parseBoundedNumber,
  snapHalfHour,
} from "@/lib/ai-time-saver";

const focusRing =
  "outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const fieldClass = `min-h-12 rounded-2xl border border-line bg-card px-4 py-3 text-base text-ink ${focusRing}`;

const HOUR_TEXT = /^\d{0,2}(\.\d?)?$/;
const RATE_TEXT = /^\d{0,4}(\.\d{0,2})?$/;

function initialHours(): Record<TimeSaverChoreId, string> {
  return {
    emails: "0",
    scheduling: "0",
    social: "0",
    paperwork: "0",
    bookkeeping: "0",
    questions: "0",
  };
}

export function TimeSaver() {
  const baseId = useId();
  const [hoursText, setHoursText] = useState(initialHours);
  const [hourlyText, setHourlyText] = useState("");
  const [touched, setTouched] = useState(false);
  const [liveSummary, setLiveSummary] = useState("");

  const hours = {
    emails: parseBoundedNumber(hoursText.emails, MAX_HOURS_PER_WEEK),
    scheduling: parseBoundedNumber(hoursText.scheduling, MAX_HOURS_PER_WEEK),
    social: parseBoundedNumber(hoursText.social, MAX_HOURS_PER_WEEK),
    paperwork: parseBoundedNumber(hoursText.paperwork, MAX_HOURS_PER_WEEK),
    bookkeeping: parseBoundedNumber(hoursText.bookkeeping, MAX_HOURS_PER_WEEK),
    questions: parseBoundedNumber(hoursText.questions, MAX_HOURS_PER_WEEK),
  };
  const hourlyParsed =
    hourlyText.trim() === "" ? null : parseBoundedNumber(hourlyText, MAX_HOURLY_VALUE);
  const hourlyValue = hourlyParsed !== null && hourlyParsed > 0 ? hourlyParsed : null;
  const estimate = estimateTimeSaved(hours, hourlyValue);
  const summary = estimateSummary(estimate, hourlyValue);

  useEffect(() => {
    if (!touched) return;
    const handle = window.setTimeout(() => setLiveSummary(summary), 600);
    return () => window.clearTimeout(handle);
  }, [summary, touched]);

  function touch() {
    setTouched(true);
  }

  function onSlider(id: TimeSaverChoreId, raw: string) {
    touch();
    setHoursText((prev) => ({ ...prev, [id]: formatHourInput(Number(raw)) }));
  }

  function onHourText(id: TimeSaverChoreId, raw: string) {
    if (raw !== "" && !HOUR_TEXT.test(raw)) return;
    touch();
    setHoursText((prev) => ({ ...prev, [id]: raw }));
  }

  function onHourBlur(id: TimeSaverChoreId) {
    setHoursText((prev) => ({
      ...prev,
      [id]: formatHourInput(parseBoundedNumber(prev[id], MAX_HOURS_PER_WEEK)),
    }));
  }

  function onHourlyText(raw: string) {
    if (raw !== "" && !RATE_TEXT.test(raw)) return;
    touch();
    setHourlyText(raw);
  }

  function onHourlyBlur() {
    if (hourlyText.trim() === "" || hourlyText === ".") {
      setHourlyText("");
      return;
    }
    const value = parseBoundedNumber(hourlyText, MAX_HOURLY_VALUE);
    setHourlyText(value > 0 ? formatRateInput(value) : "");
  }

  function clearAll() {
    touch();
    setHoursText(initialHours());
    setHourlyText("");
  }

  return (
    <div className="mt-12">
      <section aria-labelledby={`${baseId}-hours-heading`}>
        <h2
          id={`${baseId}-hours-heading`}
          className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {aiTimeSaver.hoursTitle}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{aiTimeSaver.hoursHint}</p>
        <p className="mt-2 text-base leading-relaxed text-muted">{aiTimeSaver.privacy}</p>
        <ul className="mt-8 space-y-4">
          {timeSaverChores.map((chore) => (
            <ChoreField
              key={chore.id}
              id={`${baseId}-${chore.id}`}
              label={chore.label}
              reason={chore.reason}
              shareLabel={chore.shareLabel}
              text={hoursText[chore.id]}
              onSlider={(value) => onSlider(chore.id, value)}
              onText={(value) => onHourText(chore.id, value)}
              onBlur={() => onHourBlur(chore.id)}
            />
          ))}
        </ul>
      </section>

      <div className="mt-8 rounded-3xl border border-line bg-card px-5 py-5 sm:px-6">
        <label htmlFor={`${baseId}-hourly`} className="font-display text-xl font-extrabold">
          {aiTimeSaver.hourlyLabel}{" "}
          <span className="font-sans text-base font-semibold text-muted">
            ({aiTimeSaver.hourlyOptional})
          </span>
        </label>
        <p id={`${baseId}-hourly-hint`} className="mt-2 leading-relaxed text-muted">
          {aiTimeSaver.hourlyHint}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <span className="font-display text-xl font-extrabold" aria-hidden="true">
            $
          </span>
          <input
            id={`${baseId}-hourly`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            maxLength={7}
            value={hourlyText}
            onChange={(event) => onHourlyText(event.target.value)}
            onBlur={onHourlyBlur}
            aria-describedby={`${baseId}-hourly-hint ${baseId}-hourly-unit`}
            className={`w-32 ${fieldClass}`}
          />
          <span id={`${baseId}-hourly-unit`} className="font-semibold">
            an hour
          </span>
        </div>
      </div>

      <p className="mt-6">
        <button
          type="button"
          onClick={clearAll}
          className={`inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-card px-5 font-display text-base font-extrabold text-ink ${focusRing}`}
        >
          {aiTimeSaver.clear}
        </button>
      </p>

      <section
        aria-labelledby={`${baseId}-estimate-heading`}
        className="mt-10 rounded-3xl border border-line bg-canvas-deep px-5 py-8 sm:px-8"
      >
        <h2
          id={`${baseId}-estimate-heading`}
          className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {aiTimeSaver.estimateTitle}
        </h2>
        <p className="mt-3 text-lg font-semibold leading-relaxed">{aiTimeSaver.estimateDisclaimer}</p>
        <p className="mt-6 font-display text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
          <span className="mb-2 block font-display text-xl font-extrabold sm:text-2xl">About</span>
          {formatHoursFromTenths(estimate.weekTenths)}
          <span className="mt-2 block font-display text-xl font-extrabold sm:text-2xl">
            {hourUnitFromTenths(estimate.weekTenths)} a week
          </span>
        </p>
        <p className="mt-6 font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
          <span className="mb-2 block font-display text-xl font-extrabold sm:text-2xl">About</span>
          {formatHoursFromTenths(estimate.yearTenths)}
          <span className="mt-2 block font-display text-xl font-extrabold sm:text-2xl">
            {hourUnitFromTenths(estimate.yearTenths)} a year
          </span>
        </p>
        <p className="mt-6 text-lg leading-relaxed text-muted">{aiTimeSaver.weeksNote}</p>
        {estimate.dollarsPerWeek !== null && estimate.dollarsPerYear !== null && hourlyValue !== null ? (
          <p className="mt-4 text-lg font-semibold leading-relaxed">
            At {formatRate(hourlyValue)} an hour, about {formatDollars(estimate.dollarsPerWeek)} a week
            and about {formatDollars(estimate.dollarsPerYear)} a year.
          </p>
        ) : null}
        {estimate.weekTenths === 0 ? (
          <p className="mt-4 text-lg leading-relaxed">{aiTimeSaver.emptyPrompt}</p>
        ) : null}
        {estimate.heavyWeek ? (
          <p className="mt-4 text-lg leading-relaxed">{aiTimeSaver.heavyWeek}</p>
        ) : null}
        <h3 className="mt-8 font-display text-2xl font-extrabold">How the hours add up</h3>
        <ul className="mt-4 space-y-3">
          {estimate.chores.map((chore) => (
            <li key={chore.id} className="rounded-2xl border border-line bg-card px-4 py-4">
              <p className="font-display text-lg font-extrabold">{chore.label}</p>
              <p className="mt-1 leading-relaxed text-muted">
                {formatHoursFromTenths(chore.hoursTenths)}{" "}
                {hourUnitFromTenths(chore.hoursTenths)} a week, times {chore.sharePercent}%, is about{" "}
                {formatHoursFromTenths(chore.backTenths)} {hourUnitFromTenths(chore.backTenths)} back.
              </p>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status" aria-atomic="true">
          {liveSummary}
        </p>
      </section>
    </div>
  );
}

function ChoreField({
  id,
  label,
  reason,
  shareLabel,
  text,
  onSlider,
  onText,
  onBlur,
}: {
  id: string;
  label: string;
  reason: string;
  shareLabel: string;
  text: string;
  onSlider: (value: string) => void;
  onText: (value: string) => void;
  onBlur: () => void;
}) {
  const parsed = parseBoundedNumber(text, MAX_HOURS_PER_WEEK);
  const sliderValue = snapHalfHour(parsed);
  const fill = (sliderValue / MAX_HOURS_PER_WEEK) * 100;
  const labelId = `${id}-label`;
  const reasonId = `${id}-reason`;
  const unitId = `${id}-unit`;

  return (
    <li className="rounded-3xl border border-line bg-card px-5 py-5 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label id={labelId} htmlFor={`${id}-hours`} className="font-display text-xl font-extrabold">
          {label}
        </label>
        <p className="text-sm font-semibold">{shareLabel} counted</p>
      </div>
      <p id={reasonId} className="mt-2 leading-relaxed text-muted">
        {reason}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="range"
          min={0}
          max={MAX_HOURS_PER_WEEK}
          step={0.5}
          value={sliderValue}
          onChange={(event) => onSlider(event.target.value)}
          aria-labelledby={labelId}
          aria-describedby={`${reasonId} ${unitId}`}
          aria-valuemin={0}
          aria-valuemax={MAX_HOURS_PER_WEEK}
          aria-valuenow={sliderValue}
          aria-valuetext={`${formatHourInput(sliderValue)} hours per week`}
          className="hour-slider min-h-11 min-w-0 flex-1"
          style={{ "--fill": `${fill}%` } as CSSProperties}
        />
        <div className="flex flex-wrap items-center gap-3">
          <input
            id={`${id}-hours`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            maxLength={4}
            value={text}
            onChange={(event) => onText(event.target.value)}
            onBlur={onBlur}
            aria-describedby={`${reasonId} ${unitId}`}
            className={`w-24 ${fieldClass}`}
          />
          <span id={unitId} className="shrink-0 font-semibold">
            hours a week
          </span>
        </div>
      </div>
    </li>
  );
}
