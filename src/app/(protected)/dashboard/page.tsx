"use client";

import { useEffect, useMemo, useState } from "react";

type SortKey =
  | "account"
  | "startDate"
  | "growthAfter"
  | "followers"
  | "engagement"
  | "recentPosts"
  | "niche";

interface TrackedAccountRow {
  id: number;
  avatarUrl: string;
  account: string;
  mentoradoName: string;
  startDate: string; // ISO
  growthAfter: string; // e.g. "+0.30%"
  followers: number;
  followersDelta: string; // e.g. "+149"
  engagement: string; // e.g. "0.04%"
  engagementDelta: string; // e.g. "-0.12" or "+0.12"
  engagementDeltaPct: string; // e.g. "-75.00%"
  recentPosts: number;
  recentPostsDelta: string; // e.g. "+18"
  recentPostsDeltaPct: string; // e.g. "+1.25%"
  niche: string;
}

const rowsMock: TrackedAccountRow[] = [
  {
    id: 1,
    avatarUrl: "/logo.png",
    account: "rafabri7o",
    mentoradoName: "Rafa Brito | Conteúdo",
    startDate: "2025-09-05",
    growthAfter: "+0.30%",
    followers: 1165737,
    followersDelta: "+149",
    engagement: "0.04%",
    engagementDelta: "-0.12",
    engagementDeltaPct: "-75.00%",
    recentPosts: 1457,
    recentPostsDelta: "+18",
    recentPostsDeltaPct: "+1.25%",
    niche: "Marketing/Conteúdo",
  },
];

export default function DashboardPage() {
  const [sortKey, setSortKey] = useState<SortKey>("account");
  const [period, setPeriod] = useState("Last 7 Days");
  const [rows, setRows] = useState<TrackedAccountRow[]>(rowsMock);
  const [modalOpen, setModalOpen] = useState(false);
  const [newRow, setNewRow] = useState({
    avatarUrl: "/logo.png",
    account: "",
    mentoradoName: "",
    startDate: new Date().toISOString().slice(0, 10),
    growthAfter: "+0.00%",
    followers: 0,
    followersDelta: "+0",
    engagement: "0.00%",
    engagementDelta: "+0.00",
    engagementDeltaPct: "+0.00%",
    recentPosts: 0,
    recentPostsDelta: "+0",
    recentPostsDeltaPct: "+0.00%",
    niche: "",
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("dashboardRows");
      if (stored) {
        setRows(JSON.parse(stored));
      }
    } catch {}
  }, []);

  const persistRows = (next: TrackedAccountRow[]) => {
    setRows(next);
    try {
      localStorage.setItem("dashboardRows", JSON.stringify(next));
    } catch {}
  };

  const data = useMemo(() => {
    const arr = [...rows];
    arr.sort((a, b) => {
      switch (sortKey) {
        case "account":
          return a.account.localeCompare(b.account);
        case "startDate":
          return a.startDate.localeCompare(b.startDate);
        case "growthAfter":
          return parseFloat(b.growthAfter) - parseFloat(a.growthAfter);
        case "followers":
          return b.followers - a.followers;
        case "engagement":
          return parseFloat(b.engagement) - parseFloat(a.engagement);
        case "recentPosts":
          return b.recentPosts - a.recentPosts;
        case "niche":
          return a.niche.localeCompare(b.niche);
        default:
          return 0;
      }
    });
    return arr;
  }, [rows, sortKey]);

  const brand = "#d7312c";

  const addRow = () => {
    if (!newRow.account.trim()) return;
    const id = rows.length ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const next: TrackedAccountRow[] = [
      {
        id,
        avatarUrl: newRow.avatarUrl || "/logo.png",
        account: newRow.account.trim(),
        mentoradoName: newRow.mentoradoName.trim() || newRow.account.trim(),
        startDate: newRow.startDate,
        growthAfter: newRow.growthAfter,
        followers: Number(newRow.followers) || 0,
        followersDelta: newRow.followersDelta || "+0",
        engagement: newRow.engagement || "0.00%",
        engagementDelta: newRow.engagementDelta || "+0.00",
        engagementDeltaPct: newRow.engagementDeltaPct || "+0.00%",
        recentPosts: Number(newRow.recentPosts) || 0,
        recentPostsDelta: newRow.recentPostsDelta || "+0",
        recentPostsDeltaPct: newRow.recentPostsDeltaPct || "+0.00%",
        niche: newRow.niche,
      },
      ...rows,
    ];
    persistRows(next);
    setModalOpen(false);
    setNewRow({
      avatarUrl: "/logo.png",
      account: "",
      mentoradoName: "",
      startDate: new Date().toISOString().slice(0, 10),
      growthAfter: "+0.00%",
      followers: 0,
      followersDelta: "+0",
      engagement: "0.00%",
      engagementDelta: "+0.00",
      engagementDeltaPct: "+0.00%",
      recentPosts: 0,
      recentPostsDelta: "+0",
      recentPostsDeltaPct: "+0.00%",
      niche: "",
    });
  };

  const deleteRow = (id: number) => {
    const next = rows.filter(r => r.id !== id);
    persistRows(next);
  };

  return (
    <div className="space-y-4">
      {/* Top bar mock */}
      {/* <div className="bg-white rounded-lg border border-gray-200 p-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-gray-500 text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#94a3b8" strokeWidth="1.5" />
            <path d="M12 7v6l4 2" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span>Sua avaliação gratuita começou e expira em 14 dias</span>
        </div>
        <button className="h-8 px-3 rounded-md text-white text-sm" style={{ backgroundColor: brand }}>Upgrade</button>
      </div> */}

      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-[#0F1E42]">Contas Rastreadas</h1>
        <div className="mt-3 bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-3 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="h-9 px-3 rounded-md border text-sm bg-[#f3f4f6] text-[#0F1E42]">Todas as Contas</button>
              <button title="Export" className="h-9 w-9 grid place-items-center rounded-md border">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v10m0 0l-3-3m3 3 3-3M4 19h16" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setModalOpen(true)}
                className="h-9 px-3 rounded-md text-white text-sm"
                style={{ backgroundColor: brand }}
              >
                Adicionar Conta do Mentorado
              </button>
              <select
                value={sortKey}
                onChange={e => setSortKey(e.target.value as SortKey)}
                className="h-9 px-3 rounded-md border text-sm text-[#0F1E42] bg-white"
              >
                <option value="account">Ordernar por Conta</option>
                <option value="followers">Sort: Followers</option>
                <option value="engagement">Sort: Engagement</option>
                <option value="recentPosts">Sort: Media Count</option>
                <option value="startDate">Sort: Start Date</option>
                <option value="growthAfter">Sort: Growth After</option>
                <option value="niche">Sort: Niche</option>
              </select>
              <select
                value={period}
                onChange={e => setPeriod(e.target.value)}
                className="h-9 px-3 rounded-md border text-sm text-[#0F1E42] bg-white"
              >
                <option>Últimos 7 Dias	</option>
                <option>Last 30 Days</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f8fafc] text-[#0F1E42]">
                  <th className="text-left px-4 py-3 font-semibold">Conta do Mentorado</th>
                  <th className="text-left px-4 py-3 font-semibold">Data Início Mentoria</th>
                  <th className="text-left px-4 py-3 font-semibold">Crescimento Após Mentoria</th>
                  <th className="text-left px-4 py-3 font-semibold">Contagem de Seguidores</th>
                  <th className="text-left px-4 py-3 font-semibold">Taxa de Engajamento</th>
                  <th className="text-left px-4 py-3 font-semibold">Quantidade de Publicações Recentes</th>
                  <th className="text-left px-4 py-3 font-semibold">Nicho Mentorado</th>
                  <th className="text-center px-4 py-3 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {data.map(row => (
                  <tr key={row.id} className="border-t">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={row.avatarUrl} alt="avatar" className="w-8 h-8 rounded-full" />
                        <div>
                          <div className="font-medium text-[#0F1E42]">{row.account}</div>
                          <div className="text-[#64748b] text-xs">{row.mentoradoName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#0F1E42]">{new Date(row.startDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-2 text-green-700 bg-green-100 px-2 py-0.5 rounded-full">{row.growthAfter}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[#0F1E42] font-medium">{row.followers.toLocaleString()}</div>
                      <span className="inline-flex items-center gap-2 text-green-700 bg-green-100 px-2 py-0.5 rounded-full text-xs">{row.followersDelta}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[#0F1E42] font-medium">{row.engagement}</div>
                      <div className="flex gap-1 mt-1">
                        <span className="text-red-700 bg-red-100 px-2 py-0.5 rounded-full text-xs">{row.engagementDelta}</span>
                        <span className="text-red-700 bg-red-100 px-2 py-0.5 rounded-full text-xs">{row.engagementDeltaPct}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-[#0F1E42] font-medium">{row.recentPosts}</div>
                      <div className="flex gap-1 mt-1">
                        <span className="text-green-700 bg-green-100 px-2 py-0.5 rounded-full text-xs">{row.recentPostsDelta}</span>
                        <span className="text-green-700 bg-green-100 px-2 py-0.5 rounded-full text-xs">{row.recentPostsDeltaPct}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#0F1E42]">{row.niche}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-2 text-[#64748b] hover:text-[#d7312c] hover:bg-red-50 rounded-lg" title="List view">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                          </svg>
                        </button>
                        <button onClick={() => deleteRow(row.id)} className="p-2 text-[#64748b] hover:text-[#d7312c] hover:bg-red-50 rounded-lg" title="Delete">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 7h12M9 7V5h6v2m-7 4v6m4-6v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setModalOpen(false)} />
          <div className="absolute left-1/2 -translate-x-1/2 top-[8vh] w-full max-w-2xl mx-4 rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-[#0F1E42]">Adicionar Conta do Mentorado</h3>
              <button
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Fechar"
                onClick={() => setModalOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="#334155" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Conta (handle)</label>
                <input value={newRow.account} onChange={e => setNewRow(v => ({ ...v, account: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="@usuario" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Nome do Mentorado</label>
                <input value={newRow.mentoradoName} onChange={e => setNewRow(v => ({ ...v, mentoradoName: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="Nome completo" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Data Início Mentoria</label>
                <input type="date" value={newRow.startDate} onChange={e => setNewRow(v => ({ ...v, startDate: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Crescimento Após Mentoria (%)</label>
                <input value={newRow.growthAfter} onChange={e => setNewRow(v => ({ ...v, growthAfter: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="+0.30%" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Contagem de Seguidores</label>
                <input type="number" value={newRow.followers} onChange={e => setNewRow(v => ({ ...v, followers: Number(e.target.value) }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Taxa de Engajamento (%)</label>
                <input value={newRow.engagement} onChange={e => setNewRow(v => ({ ...v, engagement: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="0.00%" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Publicações Recentes</label>
                <input type="number" value={newRow.recentPosts} onChange={e => setNewRow(v => ({ ...v, recentPosts: Number(e.target.value) }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F1E42]">Nicho Mentorado</label>
                <input value={newRow.niche} onChange={e => setNewRow(v => ({ ...v, niche: e.target.value }))} className="mt-1 w-full h-11 rounded-lg border border-gray-300 px-3 outline-none" placeholder="Ex.: Marketing" />
              </div>
            </div>

            <div className="mt-6 flex gap-3 justify-end">
              <button type="button" className="h-10 rounded-lg px-4 font-semibold" onClick={() => setModalOpen(false)} style={{ color: brand }}>
                Cancelar
              </button>
              <button type="button" className="h-10 rounded-lg px-4 text-white font-semibold" style={{ backgroundColor: brand }} onClick={addRow}>
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



