"use client";
import { useState, useEffect } from "react";
import { Bell, ChevronDown, Menu } from "lucide-react";
import { Sidebar, type View } from "@/components/sidebar";
import { Dashboard } from "@/components/dashboard";
import { InquiryForm } from "@/components/inquiry-form";
import { PlaceholderView } from "@/components/placeholder-view";

const headings: Record<View, [string, string]> = {
  dashboard: ["Good morning, Admin", "Here’s what’s happening with your clients today."],
  inquiry: ["New inquiry", "Capture the details and start a great conversation."],
  quotations: ["Quotations", "Create and manage proposals for your clients."],
  clients: ["Clients", "Your client relationships, all in one place."],
  projects: ["Projects", "Keep every delivery moving forward."],
  settings: ["Settings", "Manage your workspace preferences."]
};

export default function Home() {
  const [view, setView] = useState<View>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [data, setData] = useState<any>(null); // பேக்கெண்ட் டேட்டாவிற்காக
  const [toast, setToast] = useState<string | null>(null);
  
  // Backend இணைப்பிற்கான useEffect
  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((resData) => setData(resData.data));
  }, []);

  const [title, subtitle] = headings[view];
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(null), 3200); };

  if (!data) return <div className="p-8 text-white">Loading Workspace...</div>;

  return (
    <main className="aurora min-h-screen overflow-x-hidden p-3 text-slate-100 md:p-5">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1600px] gap-4 md:min-h-[calc(100vh-2.5rem)]">
        <Sidebar active={view} onChange={setView} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <section className="min-w-0 flex-1 rounded-[1.8rem] px-3 py-4 md:px-7 md:py-6">
          <header className="mb-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileOpen(true)} className="glass rounded-xl p-2.5 md:hidden"><Menu size={20}/></button>
              <div>
                <p className="text-xs font-medium uppercase tracking-[.18em] text-violet-300">Workspace</p>
                <h1 className="mt-1 text-xl font-semibold tracking-tight md:text-3xl">{title}</h1>
                <p className="mt-1 hidden text-sm text-slate-400 md:block">{subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="glass relative rounded-xl p-2.5 text-slate-300"><Bell size={19}/></button>
              <button className="glass flex items-center gap-2 rounded-xl p-1.5 pr-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-fuchsia-500 text-xs font-bold">A</span>
                <span className="hidden text-sm font-medium sm:block">Admin</span>
                <ChevronDown size={15}/>
              </button>
            </div>
          </header>

          {/* இங்கே inquiries-க்கு பதிலாக முழு data-வையும் Dashboard-க்கு அனுப்புகிறோம் */}
          {view === "dashboard" && <Dashboard data={data} onNewInquiry={() => setView("inquiry")} />}
          
          {view === "inquiry" && <InquiryForm onSuccess={() => { notify("Inquiry saved successfully"); setView("dashboard"); }} />}
          {view === "quotations" && <PlaceholderView view="quotations" />}
          {view === "clients" && <PlaceholderView view="clients" />}
          {view === "projects" && <PlaceholderView view="projects" />}
          {view === "settings" && <PlaceholderView view="settings" />}
        </section>
      </div>
      {toast && <div className="glass fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-medium text-emerald-200"><span className="h-2 w-2 rounded-full bg-emerald-400"/>{toast}</div>}
    </main>
  );
}