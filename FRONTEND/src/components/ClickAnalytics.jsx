import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getClickAnalytics } from "../api/shortUrl.api";
import { BarChart3 } from "lucide-react";

const ClickAnalytics = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["clickAnalytics"],
    queryFn: getClickAnalytics,
  });

  const today = new Date();

  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));

    const dateKey = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    return {
      date: dateKey,
      label: date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
      clicks: 0,
    };
  });

  (data || []).forEach((item) => {
    const day = lastSevenDays.find((d) => d.date === item._id);
    if (day) day.clicks = item.clicks;
  });

  const maxClicks = Math.max(
    ...lastSevenDays.map((day) => day.clicks),
    1
  );

  const totalClicks = lastSevenDays.reduce(
    (sum, day) => sum + day.clicks,
    0
  );

  return (
    <div className="glass-panel p-6 rounded-2xl border border-indigo-500/20 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">
              Click Analytics
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Click activity over the last 7 days
          </p>
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-indigo-300">
            {totalClicks}
          </p>
          <p className="text-xs text-slate-400">Total clicks</p>
        </div>
      </div>

      {isLoading ? (
        <p className="text-sm text-slate-400 py-12 text-center">
          Loading analytics...
        </p>
      ) : isError ? (
        <p className="text-sm text-rose-400 py-12 text-center">
          Unable to load analytics.
        </p>
      ) : (
        <div className="flex items-end justify-between gap-2 h-48 pt-4">
          {lastSevenDays.map((day) => (
            <div
              key={day.date}
              className="flex-1 h-full flex flex-col items-center justify-end gap-2"
            >
              <span className="text-xs text-slate-300">
                {day.clicks}
              </span>

              <div className="w-full flex-1 flex items-end justify-center">
                <div
                  className="w-full max-w-12 rounded-t-lg bg-indigo-500 hover:bg-indigo-400 transition-all"
                  style={{
                    height: `${Math.max(
                      (day.clicks / maxClicks) * 100,
                      2
                    )}%`,
                  }}
                />
              </div>

              <span className="text-[10px] sm:text-xs text-slate-400">
                {day.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClickAnalytics;