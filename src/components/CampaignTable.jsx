import React from "react";
import { profitOf } from "../data/seed";

const CampaignTable = (props) => {
  const { rows, onDelete, onSelect, selectedId } = props;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-slate-800 text-slate-400">
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Start</th>
            <th className="px-4 py-2 text-left">End</th>
            <th className="px-4 py-2 text-right">Clicks</th>
            <th className="px-4 py-2 text-right">Cost</th>
            <th className="px-4 py-2 text-right">Revenue</th>
            <th className="px-4 py-2 text-right">Profit</th>
            <th className="px-4 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr
              key={c.id}
              className={`border-b border-slate-800 hover:bg-slate-800/40 ${
                selectedId === c.id ? "bg-slate-800/60" : ""
              }`}
            >
              <td className="px-4 py-2">
                <button
                  className="text-indigo-300 hover:underline"
                  onClick={() => onSelect(c)}
                >
                  {c.name}
                </button>
              </td>
              <td className="px-4 py-2">{c.startDate}</td>
              <td className="px-4 py-2">{c.endDate}</td>
              <td className="px-4 py-2 text-right">
                {c.clicks.toLocaleString()}
              </td>
              <td className="px-4 py-2 text-right">${c.cost.toFixed(2)}</td>
              <td className="px-4 py-2 text-right">${c.revenue.toFixed(2)}</td>
              <td
                className={`px-4 py-2 text-right font-medium ${
                  profitOf(c) >= 0 ? "text-emerald-400" : "text-red-400"
                }`}
              >
                ${profitOf(c).toFixed(2)}
              </td>
              <td className="px-4 py-2 text-right">
                <button
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white"
                  onClick={() => onDelete(c.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan="8" className="px-4 py-10 text-center text-slate-400">
                No campaigns yet. Add one above.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CampaignTable;
