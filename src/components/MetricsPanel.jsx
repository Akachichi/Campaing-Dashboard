import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { profitOf } from "../data/seed";

const MetricsPanel = (props) => {
  const { campaign, onClose } = props;
  const data = campaign.daily && campaign.daily.length ? campaign.daily : [];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Daily Performance: {campaign.name}
        </h2>
        <button
          className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800"
          onClick={onClose}
        >
          Close
        </button>
      </div>
      <p className="text-slate-400 text-sm">
        Period {campaign.startDate} → {campaign.endDate} · Clicks{" "}
        {campaign.clicks.toLocaleString()} · Cost ${campaign.cost.toFixed(2)} ·
        Revenue ${campaign.revenue.toFixed(2)} · Profit $
        {profitOf(campaign).toFixed(2)}
      </p>
      <div className="h-80 w-full">
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              dot={false}
              strokeWidth={2}
            />
            <Line type="monotone" dataKey="cost" dot={false} strokeWidth={2} />
            <Line
              type="monotone"
              dataKey="clicks"
              dot={false}
              strokeWidth={1}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MetricsPanel;
