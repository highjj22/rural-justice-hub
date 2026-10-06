import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Camera, Check, ChevronLeft, CloudOff, FileText, Languages, Mic, Printer, Send, Signal, Upload, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitCase, type CaseInput } from "@/lib/cases.functions";

const QUEUE_KEY = "voqo-field-queue";
function readQueue(): CaseInput[] {
  try { return JSON.parse(window.localStorage.getItem(QUEUE_KEY) ?? "[]") as CaseInput[]; } catch { return []; }
}
function writeQueue(q: CaseInput[]) { window.localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); }

export const Route = createFileRoute("/field")({
  head: () => ({ meta: [
    { title: "Field Case Intake — AAASS" },
    { name: "description", content: "AAASS's assisted field workspace for citizen intake, voice statements, document capture, and case tracking." },
    { property: "og:title", content: "Field Case Intake — AAASS" },
    { property: "og:description", content: "Fast, offline-aware legal case intake for field agents and CSC operators." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: FieldPage,
});

type Draft = { name: string; phone: string; identifier: string; village: string; income: string; category: string; statement: string };
const emptyDraft: Draft = { name: "", phone: "", identifier: "", village: "", income: "", category: "", statement: "" };
const copy = {
  en: { title: "New case intake", citizen: "Citizen details", name: "Full name", phone: "Mobile / proxy mobile", id: "ID number", village: "Village / Panchayat", income: "Income bracket", category: "Legal category", statement: "Citizen statement", record: "Record voice statement", hint: "Up to 3 minutes · regional speech supported", docs: "Attach documents", scan: "Scan with camera", upload: "Upload files", submit: "Submit & print receipt", saved: "Draft saved on this device", lang: "हिंदी" },
  hi: { title: "नया मामला दर्ज करें", citizen: "नागरिक विवरण", name: "पूरा नाम", phone: "मोबाइल / वैकल्पिक मोबाइल", id: "पहचान संख्या", village: "गाँव / पंचायत", income: "आय वर्ग", category: "कानूनी श्रेणी", statement: "नागरिक का बयान", record: "बोलकर समस्या दर्ज करें", hint: "अधिकतम 3 मिनट · क्षेत्रीय भाषा समर्थित", docs: "दस्तावेज़ जोड़ें", scan: "कैमरे से स्कैन करें", upload: "फ़ाइल अपलोड करें", submit: "जमा करें और रसीद प्रिंट करें", saved: "ड्राफ्ट इस डिवाइस पर सुरक्षित है", lang: "English" },
};

function FieldPage() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [online, setOnline] = useState(true);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const t = copy[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("voqo-field-draft");
    if (saved) { try { setDraft(JSON.parse(saved) as Draft); } catch { window.localStorage.removeItem("voqo-field-draft"); } }
    const update = () => setOnline(window.navigator.onLine);
    update(); window.addEventListener("online", update); window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);

  useEffect(() => { window.localStorage.setItem("voqo-field-draft", JSON.stringify(draft)); }, [draft]);
  useEffect(() => { if (!recording) return; const timer = window.setInterval(() => setSeconds(s => s >= 179 ? 180 : s + 1), 1000); return () => window.clearInterval(timer); }, [recording]);
  const update = (key: keyof Draft, value: string) => setDraft(d => ({ ...d, [key]: value }));

  const [queued, setQueued] = useState(0);
  const [reference, setReference] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const flushing = useRef(false);
  const flush = async () => {
    if (flushing.current || !window.navigator.onLine) return;
    flushing.current = true;
    try {
      let queue = readQueue();
      while (queue.length) {
        const item = queue[0];
        if (!item) break;
        const res = await submitCase({ data: item });
        queue = readQueue().filter(q => q.clientId !== item.clientId);
        writeQueue(queue);
        if (item.clientId === lastId.current) setReference(res.reference);
      }
      setError(null);
    } catch { setError("Couldn't reach the server. The case is saved on this tablet and will send automatically."); }
    finally { flushing.current = false; setQueued(readQueue().length); }
  };
  const lastId = useRef<string | null>(null);
  useEffect(() => { setQueued(readQueue().length); void flush(); const on = () => void flush(); window.addEventListener("online", on); return () => window.removeEventListener("online", on); }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.category) { setError("Pick a legal category."); return; }
    if (draft.phone && !/^[6-9]\d{9}$/.test(draft.phone)) { setError("Enter a valid 10-digit Indian mobile number."); return; }
    const item: CaseInput = { clientId: crypto.randomUUID(), ...draft };
    lastId.current = item.clientId;
    writeQueue([...readQueue(), item]);
    setQueued(readQueue().length); setReference(null); setError(null);
    setSubmitted(true); setDraft(emptyDraft); window.localStorage.removeItem("voqo-field-draft");
    void flush();
  };

  return <main className="min-h-screen bg-muted/50">
    <header className="bg-primary text-primary-foreground"><div className="mx-auto grid min-h-20 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6"><div className="flex min-w-0 items-center gap-3"><Link to="/" aria-label="Back to portal selection" className="grid size-11 shrink-0 place-items-center rounded-md border border-primary-foreground/20"><ChevronLeft /></Link><div className="min-w-0"><h1 className="truncate text-lg font-bold">AAASS FIELD</h1></div></div><div className="flex shrink-0 items-center gap-2"><span className={`hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold sm:flex ${online ? "bg-success/15 text-success" : "bg-warning/15 text-warning"}`}>{online ? <Signal className="size-4"/> : <CloudOff className="size-4"/>}{online ? (queued ? `Online · sending ${queued}` : "Online · synced") : `Offline · ${queued} waiting`}</span><Button variant="saffron" onClick={() => setLanguage(l => l === "en" ? "hi" : "en")}><Languages className="size-4" />{t.lang}</Button></div></div></header>

    <div className="mx-auto grid max-w-[1440px] gap-6 p-4 sm:p-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><h2 className="mt-2 text-3xl font-extrabold tracking-normal">{t.title}</h2></div><span className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Check className="size-4 text-success" /> {t.saved}</span></div>

        {submitted && <div role="status" className="flex items-center gap-3 rounded-lg border border-success/30 bg-success/10 p-4 text-sm font-semibold text-success"><Check /> {reference ? `Case sent to AAASS admins. Reference: ${reference}` : "Case saved on this tablet. It will send as soon as there's internet."}</div>}
        {error && <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm font-semibold text-destructive">{error}</div>}

        <section className="rounded-lg border border-border bg-card p-5 sm:p-7"><div className="mb-6 flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">1</span><h3 className="text-xl font-bold">{t.citizen}</h3></div><div className="grid gap-5 sm:grid-cols-2"><Field label={t.name}><input required value={draft.name} onChange={e=>update("name",e.target.value)} maxLength={100} className="h-13 w-full rounded-md border border-input bg-background px-4" /></Field><Field label={t.phone}><input value={draft.phone} onChange={e=>update("phone",e.target.value.replace(/[^0-9]/g,""))} inputMode="numeric" maxLength={10} className="h-13 w-full rounded-md border border-input bg-background px-4" /></Field><Field label={t.id}><input required value={draft.identifier} onChange={e=>update("identifier",e.target.value)} maxLength={20} placeholder="Aadhaar / ration card" className="h-13 w-full rounded-md border border-input bg-background px-4" /></Field><Field label={t.village}><input required value={draft.village} onChange={e=>update("village",e.target.value)} maxLength={100} className="h-13 w-full rounded-md border border-input bg-background px-4" /></Field><Field label={t.income}><select required value={draft.income} onChange={e=>update("income",e.target.value)} className="h-13 w-full rounded-md border border-input bg-background px-4"><option value="">Select bracket</option><option>Below ₹1 lakh</option><option>₹1–3 lakh</option><option>Above ₹3 lakh</option></select></Field></div><div className="mt-6"><span className="field-label">{t.category}</span><div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">{["Land", "Labour", "Domestic", "Civil rights"].map(cat => <button type="button" key={cat} onClick={()=>update("category",cat)} className={`min-h-13 rounded-md border px-3 text-sm font-bold ${draft.category === cat ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background"}`}>{cat}</button>)}</div></div></section>

        <section className="rounded-lg border border-border bg-card p-5 sm:p-7"><div className="mb-6 flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">2</span><h3 className="text-xl font-bold">{t.statement}</h3></div><button type="button" onClick={()=>{ setRecording(r=>!r); if(recording) update("statement","Voice statement recorded and ready for transcription."); }} className={`flex min-h-28 w-full items-center justify-center gap-4 rounded-lg border-2 border-dashed p-5 text-left ${recording ? "border-destructive bg-destructive/5" : "border-input bg-background"}`}><span className={`grid size-14 shrink-0 place-items-center rounded-full ${recording ? "bg-destructive text-destructive-foreground" : "bg-accent text-accent-foreground"}`}><Mic /></span><span><strong className="block text-base">{recording ? `Recording ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}` : t.record}</strong><span className="mt-1 block text-sm text-muted-foreground">{recording ? "Tap to stop and save" : t.hint}</span></span></button><textarea value={draft.statement} onChange={e=>update("statement",e.target.value)} maxLength={2000} placeholder="Typed summary or transcript appears here…" className="mt-4 min-h-28 w-full rounded-md border border-input bg-background p-4" /></section>

        <section className="rounded-lg border border-border bg-card p-5 sm:p-7"><div className="mb-6 flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">3</span><h3 className="text-xl font-bold">{t.docs}</h3></div><input ref={fileRef} type="file" accept="image/*,.pdf" multiple capture="environment" className="sr-only"/><div className="grid gap-3 sm:grid-cols-2"><Button type="button" size="lg" variant="outline" onClick={()=>fileRef.current?.click()}><Camera />{t.scan}</Button><Button type="button" size="lg" variant="outline" onClick={()=>fileRef.current?.click()}><Upload />{t.upload}</Button></div></section>
        <Button type="submit" size="lg" variant="saffron" className="w-full"><Printer />{t.submit}</Button>
      </form>

      <aside className="space-y-6">
        <section className="rounded-lg border border-border bg-card p-5"><div className="flex items-center justify-between"><h3 className="font-bold">Case status</h3></div><ol className="mt-6 space-y-0">{[["Submitted","",false],["Advocate assigned","",false],["Court / mediation","",false],["Resolved","",false]].map(([label,date,done],i)=><li key={label as string} className="grid grid-cols-[24px_1fr] gap-3"><div className="flex flex-col items-center"><span className={`grid size-6 place-items-center rounded-full text-xs ${done ? "bg-success text-primary-foreground" : "border-2 border-border bg-card"}`}>{done ? <Check className="size-3"/> : i+1}</span>{i<3 && <span className="h-10 w-px bg-border"/>}</div><div><strong className="block text-sm">{label}</strong><span className="text-xs text-muted-foreground">{date}</span></div></li>)}</ol></section>
        <section className="rounded-lg border border-border bg-card p-5"><h3 className="font-bold">Citizen update</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Send a simple status message to the citizen's basic phone.</p><div className="mt-5 grid gap-3"><Button variant="outline"><Send /> Send SMS update</Button><Button variant="outline"><Volume2 /> Send voice update</Button></div></section>
      </aside>
    </div>
  </main>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label><span className="field-label">{label}</span><span className="mt-2 block">{children}</span></label>; }