"use client";
import { useEffect, useState, useMemo } from "react";
import { type View } from "./sidebar";
import { FileText, FolderKanban, Settings2, Users, Plus, X, Download, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const copy: Record<Exclude<View, "dashboard" | "inquiry">, { title: string; detail: string; icon: typeof Users }> = {
  quotations: { title: "Quotations List", detail: "Manage and track proposals for your clients.", icon: FileText }, 
  clients: { title: "Client Directory", detail: "Your client relationships, all in one place.", icon: Users }, 
  projects: { title: "Converted Projects", detail: "A clear view of your active deliveries.", icon: FolderKanban }, 
  settings: { title: "Workspace settings", detail: "Personalise your workspace and team preferences.", icon: Settings2 }
};

export function PlaceholderView({ view }: { view: Exclude<View, "dashboard" | "inquiry"> }) {
  const [data, setData] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<any>({});
  
  // New States for Search, Date Filter & Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // ஒரு பக்கத்திற்கு 5 டேட்டாவை மட்டும் காட்ட

  const { title, detail, icon: Icon } = copy[view]; 

  const fetchData = () => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((resData) => setData(resData.data));
  };

  useEffect(() => {
    fetchData();
  }, [view]);

  // புதிய டேட்டாவை பேக்கெண்டிற்கு அனுப்புதல்
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let type = "";
    if (view === "quotations") type = "quotation";
    else if (view === "clients") type = "client";
    else if (view === "projects") type = "project";

    const res = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, payload: { ...formData, date: new Date().toISOString().split('T')[0] } })
    });

    if (res.ok) {
      setShowModal(false);
      setFormData({});
      fetchData(); 
    }
  };

  // டேட்டாவை ஃபில்டர் செய்தல் (Search & Date filter)
  const currentList = useMemo(() => {
    if (!data) return [];
    let list = [];
    if (view === "quotations") list = data.quotationsList || [];
    else if (view === "clients") list = data.clientsList || [];
    else if (view === "projects") list = data.convertedProjects || [];

    return list.filter((item: any) => {
      const matchesSearch = Object.values(item).some((val: any) => 
        String(val).toLowerCase().includes(searchTerm.toLowerCase())
      );
      const matchesDate = selectedDate ? item.date === selectedDate : true;
      return matchesSearch && matchesDate;
    });
  }, [data, view, searchTerm, selectedDate]);

  // Pagination Logic
  const totalPages = Math.ceil(currentList.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return currentList.slice(start, start + itemsPerPage);
  }, [currentList, currentPage]);

  // Export to Excel (CSV format)
  const exportToExcel = () => {
    if (currentList.length === 0) return;
    const headers = Object.keys(currentList[0]).join(",");
    const rows = currentList.map((item: any) => Object.values(item).map(val => `"${val}"`).join(",")).join("\n");
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${view}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!data) {
    return (
      <div className="glass grid min-h-72 place-items-center rounded-3xl p-8 text-center">
        <div className="text-slate-400">Loading {view}...</div>
      </div>
    );
  }

  // ஹெட்டர் மற்றும் கண்ட்ரோல் பட்டன்கள் (Search, Date, Export, Add New)
  const renderHeaderWithControls = () => (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-slate-400">{detail}</p>
        </div>
        {view !== "settings" && (
          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={exportToExcel}
              className="flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition"
            >
              <Download size={16}/> Export Excel
            </button>
            <button 
              onClick={() => { setFormData({}); setShowModal(true); }} 
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold shadow-lg shadow-violet-900/30 transition hover:brightness-110"
            >
              <Plus size={17}/> Add New {view.slice(0, -1)}
            </button>
          </div>
        )}
      </div>

      {/* Search & Date Filter Bar */}
      {view !== "settings" && (
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white/[0.02] p-3 rounded-2xl border border-white/5">
          <input 
            type="text" 
            placeholder="Search records..." 
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full sm:w-72 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
          />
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
      )}
    </div>
  );

  // Pagination Footer Controls
  const renderPagination = () => {
    if (totalPages <= 1) return null;
    return (
      <div className="mt-4 flex items-center justify-between border-t border-white/[.08] pt-4 text-sm text-slate-400">
        <div>Showing page {currentPage} of {totalPages}</div>
        <div className="flex items-center gap-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="p-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 text-white"
          >
            <ChevronLeft size={16}/>
          </button>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="p-2 rounded-xl bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 text-white"
          >
            <ChevronRight size={16}/>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. Quotations View */}
      {view === "quotations" && (
        <div className="glass rounded-3xl p-6 md:p-8">
          {renderHeaderWithControls()}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/[.08] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="pb-3 px-3 font-medium">Quote No</th>
                  <th className="pb-3 px-3 font-medium">Client</th>
                  <th className="pb-3 px-3 font-medium">Amount</th>
                  <th className="pb-3 px-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((q: any) => (
                  <tr key={q.id} className="border-b border-white/[.055] transition hover:bg-white/[.035]">
                    <td className="py-4 px-3 font-medium text-slate-100">{q.quoteNo}</td>
                    <td className="py-4 px-3 text-slate-300">{q.client}</td>
                    <td className="py-4 px-3 text-slate-200">{q.amount}</td>
                    <td className="py-4 px-3">
                      <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-200 ring-1 ring-amber-400/20">
                        {q.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {paginatedData.length === 0 && (
                  <tr><td colSpan={4} className="text-center py-6 text-slate-400">No records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {renderPagination()}
        </div>
      )}

      {/* 2. Clients View */}
      {view === "clients" && (
        <div className="glass rounded-3xl p-6 md:p-8">
          {renderHeaderWithControls()}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/[.08] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="pb-3 px-3 font-medium">Name</th>
                  <th className="pb-3 px-3 font-medium">Email</th>
                  <th className="pb-3 px-3 font-medium">Project Type</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((c: any) => (
                  <tr key={c.id} className="border-b border-white/[.055] transition hover:bg-white/[.035]">
                    <td className="py-4 px-3 font-medium text-slate-100">{c.name}</td>
                    <td className="py-4 px-3 text-slate-300">{c.email}</td>
                    <td className="py-4 px-3 text-violet-300">{c.project}</td>
                  </tr>
                ))}
                {paginatedData.length === 0 && (
                  <tr><td colSpan={3} className="text-center py-6 text-slate-400">No records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {renderPagination()}
        </div>
      )}

      {/* 3. Projects View */}
      {view === "projects" && (
        <div className="glass rounded-3xl p-6 md:p-8">
          {renderHeaderWithControls()}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/[.08] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="pb-3 px-3 font-medium">Project Name</th>
                  <th className="pb-3 px-3 font-medium">Status</th>
                  <th className="pb-3 px-3 font-medium">Review</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((p: any) => (
                  <tr key={p.id} className="border-b border-white/[.055] transition hover:bg-white/[.035]">
                    <td className="py-4 px-3 font-medium text-slate-100">{p.name}</td>
                    <td className="py-4 px-3">
                      <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-200 ring-1 ring-emerald-400/20">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-slate-400">{p.review}</td>
                  </tr>
                ))}
                {paginatedData.length === 0 && (
                  <tr><td colSpan={3} className="text-center py-6 text-slate-400">No records found</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {renderPagination()}
        </div>
      )}

      {/* 4. Settings View */}
      {view === "settings" && (
        <div className="glass grid min-h-72 place-items-center rounded-3xl p-8 text-center">
          <div>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-400/15 text-violet-200">
              <Icon size={25}/>
            </span>
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">{detail}</p>
          </div>
        </div>
      )}

      {/* Modal Form for Adding New Record */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="glass w-full max-w-md rounded-3xl p-6 bg-slate-950/80 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold capitalize">Add New {view.slice(0, -1)}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {view === "quotations" && (
                <>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Quote No</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. QT-102" value={formData.quoteNo || ""} onChange={e => setFormData({...formData, quoteNo: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Client Name</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Acme Corp" value={formData.client || ""} onChange={e => setFormData({...formData, client: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Amount</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. ₹50,000" value={formData.amount || ""} onChange={e => setFormData({...formData, amount: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Status</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Pending Submission" value={formData.status || ""} onChange={e => setFormData({...formData, status: e.target.value})} />
                  </div>
                </>
              )}

              {view === "clients" && (
                <>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Client Name</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. John Doe" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Email</label>
                    <input required type="email" className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. john@example.com" value={formData.email || ""} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Project Type</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Web Development" value={formData.project || ""} onChange={e => setFormData({...formData, project: e.target.value})} />
                  </div>
                </>
              )}

              {view === "projects" && (
                <>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Project Name</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Portal Redesign" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Status</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. In Progress" value={formData.status || ""} onChange={e => setFormData({...formData, status: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">Review</label>
                    <input required className="w-full py-2 px-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Excellent feedback" value={formData.review || ""} onChange={e => setFormData({...formData, review: e.target.value})} />
                  </div>
                </>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-xl px-4 py-2 text-sm text-slate-400 hover:text-white">Cancel</button>
                <button type="submit" className="rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-900/30">Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}