"use client";
import { ArrowUpRight, CalendarDays, CheckCircle2, Clock3, MoreHorizontal, Plus, Search, UsersRound, Download, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

// Tones config remains same
const tones: Record<string, string> = { 
  "New": "bg-violet-400/15 text-violet-200 ring-violet-400/20", 
  "Follow-up": "bg-amber-400/15 text-amber-200 ring-amber-400/20", 
  "Converted": "bg-emerald-400/15 text-emerald-200 ring-emerald-400/20" 
};

export function Dashboard({ data, onNewInquiry }: { data: any; onNewInquiry: () => void }) {
  const [query, setQuery] = useState(""); 
  const [selectedDate, setSelectedDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // ஒரு பக்கத்திற்கு 5 இன்குயரி மட்டும் காட்ட

  // பேக்கெண்ட் தரவுகளை Search மற்றும் Date மூலம் ஃபில்டர் செய்தல்
  const filtered = useMemo(() => {
    if (!data?.inquiriesList) return [];
    return data.inquiriesList.filter((row: any) => {
      const matchesSearch = row.client.toLowerCase().includes(query.toLowerCase()) || 
                            row.type.toLowerCase().includes(query.toLowerCase());
      const matchesDate = selectedDate ? row.date === selectedDate : true;
      return matchesSearch && matchesDate;
    });
  }, [query, selectedDate, data]);

  // Pagination Logic
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage]);

  // Export to Excel (CSV format)
  const exportToExcel = () => {
    if (filtered.length === 0) return;
    const headers = Object.keys(filtered[0]).join(",");
    const rows = filtered.map((item: any) => Object.values(item).map(val => `"${val}"`).join(",")).join("\n");
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `inquiries_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const cards = [
    { label: "New inquiries", value: data?.metrics?.newInquiries || 0, icon: UsersRound, color: "from-violet-500/30 to-indigo-500/10", iconColor: "text-violet-200" }, 
    { label: "Pending follow-up", value: data?.metrics?.pendingFollowUp || 0, icon: Clock3, color: "from-amber-500/25 to-orange-500/10", iconColor: "text-amber-200" }, 
    { label: "Converted projects", value: data?.metrics?.convertedProjects || 0, icon: CheckCircle2, color: "from-teal-500/25 to-emerald-500/10", iconColor: "text-teal-200" }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, color, iconColor }) => (
          <article key={label} className={`glass overflow-hidden rounded-2xl bg-gradient-to-br ${color} p-5`}>
            <div className="flex items-start justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-white/[.1] ${iconColor}`}><Icon size={20}/></span>
              <button className="text-slate-400 hover:text-white"><MoreHorizontal size={19}/></button>
            </div>
            <p className="mt-6 text-sm text-slate-300">{label}</p>
            <span className="text-3xl font-semibold tracking-tight">{value}</span>
          </article>
        ))}
      </div>

      <section className="glass rounded-2xl p-4 md:p-6">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">Recent inquiries</h2>
            <p className="mt-1 text-sm text-slate-400">A snapshot of your latest conversations.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={exportToExcel}
              className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition"
            >
              <Download size={16}/> Export Excel
            </button>
            <button onClick={onNewInquiry} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold shadow-lg shadow-violet-900/30 transition hover:brightness-110">
              <Plus size={17}/>New inquiry
            </button>
          </div>
        </div>

        {/* Search & Date Filter Bar */}
        <div className="mb-4 flex flex-col sm:flex-row gap-3 items-center justify-between bg-white/[0.02] p-3 rounded-2xl border border-white/5">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search client or service..." 
              value={query}
              onChange={(e) => { setQuery(e.target.value); setCurrentPage(1); }}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Calendar size={16} className="text-slate-400"/>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => { setSelectedDate(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            />
            {selectedDate && (
              <button onClick={() => setSelectedDate("")} className="text-xs text-violet-400 hover:underline">Clear</button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-y border-white/[.08] text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-3 py-3 font-medium">Client</th>
                <th className="px-3 py-3 font-medium">Service</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((inquiry: any) => (
                <tr key={inquiry.id} className="border-b border-white/[.055] transition hover:bg-white/[.035]">
                  <td className="px-3 py-4 font-medium">{inquiry.client}</td>
                  <td className="px-3 py-4 text-slate-300">{inquiry.type}</td>
                  <td className="px-3 py-4 text-slate-400">{inquiry.date}</td>
                  <td className="px-3 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${tones[inquiry.status] || "bg-slate-800 text-slate-300"}`}>
                      {inquiry.status}
                    </span>
                  </td>
                </tr>
              ))}
              {paginatedData.length === 0 && (
                <tr><td colSpan={4} className="text-center py-6 text-slate-400">No inquiries found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between border-t border-white/[.08] pt-4 text-sm text-slate-400">
            <div>Showing page {currentPage} of {totalPages}</div>
            <div className="flex items-center gap-2">
              <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                className="p-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 text-white transition"
              >
                <ChevronLeft size={16}/>
              </button>
              <button 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                className="p-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 text-white transition"
              >
                <ChevronRight size={16}/>
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}