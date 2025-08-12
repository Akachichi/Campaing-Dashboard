import React, { useMemo, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { seedCampaigns, profitOf } from "./data/seed";
import CampaignForm from "./components/CampaignForm";
import Controls from "./components/Controls";
import CampaignTable from "./components/CampaignTable";
import MetricsPanel from "./components/MetricsPanel";

const App = () => {
  const [campaigns, setCampaigns] = useLocalStorage(
    "fs_campaigns_v1",
    seedCampaigns()
  );
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState({ key: "startDate", dir: "desc" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return campaigns.filter((c) => c.name.toLowerCase().includes(q));
  }, [campaigns, query]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    const { key, dir } = sort;
    const val = (c) => (key === "profit" ? profitOf(c) : c[key]);
    copy.sort((a, b) => {
      const A = val(a);
      const B = val(b);
      let cmp;
      if (typeof A === "string" && typeof B === "string")
        cmp = A.localeCompare(B);
      else cmp = (A ?? 0) - (B ?? 0);
      return dir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sort]);

  const addCampaign = (newCamp) => setCampaigns((prev) => [newCamp, ...prev]);
  const deleteCampaign = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-8 space-y-6">
        <header className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Campaign Cost & Revenue Dashboard
            </h1>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 md:p-6 shadow-sm">
          <CampaignForm onAdd={addCampaign} />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 md:p-6 shadow-sm">
          <Controls
            query={query}
            onQuery={setQuery}
            sort={sort}
            onSort={setSort}
          />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-2 md:p-4 shadow-sm">
          <CampaignTable
            rows={sorted}
            onDelete={deleteCampaign}
            onSelect={setSelected}
            selectedId={selected?.id}
          />
        </section>

        {selected && (
          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4 md:p-6 shadow-sm">
            <MetricsPanel
              campaign={selected}
              onClose={() => setSelected(null)}
            />
          </section>
        )}
      </div>
    </div>
  );
};

export default App;
