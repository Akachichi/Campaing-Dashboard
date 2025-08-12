import React from "react";

const Controls = (props) => {
  const { query, onQuery, sort, onSort } = props;
  const { key, dir } = sort;
  const setKey = (k) =>
    onSort((prev) => ({ key: k, dir: prev.key === k ? prev.dir : "asc" }));
  const toggleDir = () =>
    onSort((prev) => ({ ...prev, dir: prev.dir === "asc" ? "desc" : "asc" }));

  const btn = (active) =>
    `px-3 py-2 rounded-xl border ${
      active
        ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
        : "border-slate-700 bg-slate-900 hover:bg-slate-800"
    }`;

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex items-center gap-3">
        <label className="text-xs text-slate-400 flex flex-col gap-1">
          Search
          <input
            className="w-64 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Filter by name…"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-slate-400">Sort by:</span>
        <div className="flex gap-2">
          <button
            className={btn(key === "name")}
            onClick={() => setKey("name")}
          >
            Name
          </button>
          <button
            className={btn(key === "startDate")}
            onClick={() => setKey("startDate")}
          >
            Start
          </button>
          <button
            className={btn(key === "endDate")}
            onClick={() => setKey("endDate")}
          >
            End
          </button>
          <button
            className={btn(key === "profit")}
            onClick={() => setKey("profit")}
          >
            Profit
          </button>
        </div>
        <button
          className="px-3 py-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800"
          onClick={toggleDir}
        >
          {dir === "asc" ? "Asc" : "Desc"}
        </button>
      </div>
    </div>
  );
};

export default Controls
