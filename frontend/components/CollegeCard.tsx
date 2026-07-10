import Link from "next/link";
import type { College } from "@/lib/api";

interface Props {
  college: College;
}

function fmt(value: number | null, options: Intl.NumberFormatOptions): string {
  if (value === null || value === undefined) return "N/A";
  return new Intl.NumberFormat("en-US", options).format(value);
}

const TYPE_LABEL: Record<string, string> = {
  "public": "Public",
  "private nonprofit": "Private",
  "private for-profit": "For-Profit",
};

export default function CollegeCard({ college }: Props) {
  return (
    <Link
      href={`/colleges/${college.id}`}
      className="block rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-blue-300"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-gray-900 leading-snug">
          {college.name}
        </h2>
        {college.type && (
          <span className="shrink-0 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
            {TYPE_LABEL[college.type] ?? college.type}
          </span>
        )}
      </div>

      {college.location && (
        <p className="mt-1 text-sm text-gray-500">{college.location}</p>
      )}

      <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-gray-50 px-2 py-2">
          <dt className="text-xs text-gray-500">Acceptance</dt>
          <dd className="mt-0.5 text-sm font-semibold text-gray-800">
            {fmt(
              college.acceptance_rate !== null ? college.acceptance_rate * 100 : null,
              { maximumFractionDigits: 1, style: "decimal" }
            )}
            {college.acceptance_rate !== null ? "%" : ""}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 px-2 py-2">
          <dt className="text-xs text-gray-500">Enrollment</dt>
          <dd className="mt-0.5 text-sm font-semibold text-gray-800">
            {fmt(college.enrollment, { notation: "compact" })}
          </dd>
        </div>
        <div className="rounded-lg bg-gray-50 px-2 py-2">
          <dt className="text-xs text-gray-500">Avg Cost</dt>
          <dd className="mt-0.5 text-sm font-semibold text-gray-800">
            {fmt(college.avg_cost, { style: "currency", currency: "USD", maximumFractionDigits: 0, notation: "compact" })}
          </dd>
        </div>
      </dl>
    </Link>
  );
}
