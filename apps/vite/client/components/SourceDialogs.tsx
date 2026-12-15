import { useEffect, useRef, useState, type ReactNode } from "react"
import { Camera, CheckCircle2, FileText, Loader2, Upload, X } from "lucide-react"
import { useConnection } from "../lib/mercury-connect"
import { findAmount, findDueDate, newId, parsePastedText, parseWhatsAppExport, type DetectedBill } from "../lib/billDetect"
import { addBills } from "../lib/billStore"
import { formatMoney } from "../lib/currencies"
import { CurrencyPicker } from "./CurrencyPicker"

export type SourceKey = "gmail" | "whatsapp" | "outlook" | "bank" | "sms" | "paper"

function Modal({ title, subtitle, onClose, children }: { title: string; subtitle: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-ds-lg" data-oid="8c876790e1" data-oid-component-root="true">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-foreground/20 backdrop-blur-md" data-oid="cf1e935a6e" />
      <div role="dialog" aria-modal="true" aria-label={title} className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-card bg-background/90 p-ds-xl shadow-2xl shadow-foreground/20 backdrop-blur-2xl" data-oid="1323d3de2c">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-ds-md top-ds-md flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground" data-oid="9ef9e6e206">
          <X className="h-4 w-4" data-oid="f7f8e15c1a" />
        </button>
        <h3 className="pr-ds-2xl type-heading text-foreground" data-oid="4d1497b7a6">{title}</h3>
        <p className="mt-ds-xs type-body text-muted-foreground" data-oid="be907f42cf">{subtitle}</p>
        <div className="mt-ds-lg" data-oid="b77044d0a7">{children}</div>
      </div>
    </div>
  )
}

function Added({ count, onClose }: { count: number; onClose: () => void }) {
  return (
    <div className="rounded-lg border border-border bg-accent p-ds-lg text-center" data-oid="e48ab39d2e" data-oid-component-root="true">
      <CheckCircle2 className="mx-auto h-8 w-8 text-accent-foreground" data-oid="e89a96863d" />
      <p className="mt-ds-sm type-label text-accent-foreground" data-oid="97d79429ea">{`${count} bill${count === 1 ? "" : "s"} added to Detected bills`}</p>
      <button type="button" onClick={onClose} className="ds-button ds-button-primary mt-ds-md" data-oid="7a6a8f8b69">Done</button>
    </div>
  )
}

function FoundList({ found, onConfirm, onReset }: { found: DetectedBill[]; onConfirm: () => void; onReset: () => void }) {
  if (!found.length)
    return (
      <div className="rounded-lg border border-warning/40 bg-warning/10 p-ds-md" data-oid="fab53a69f9" data-oid-component-root="true">
        <p className="type-body text-foreground" data-oid="a40a93abfc">No bills with an amount found. Try messages that mention an amount like “₱3,240” or “INR 4,200”.</p>
        <button type="button" onClick={onReset} className="ds-button ds-button-secondary mt-ds-sm" data-oid="91c237ed7c">Try again</button>
      </div>
    )
  return (
    <div data-oid="b54f807d07" data-oid-component-root="true">
      <p className="type-label text-foreground" data-oid="70e3835624">{`Found ${found.length} possible bill${found.length === 1 ? "" : "s"}`}</p>
      <ul className="mt-ds-sm flex max-h-64 flex-col gap-ds-xs overflow-y-auto" data-oid="af52d507b9">
        {found.map((b, index) => (
          <li key={b.id} data-index={index} className="flex items-center gap-ds-sm rounded-md border border-border bg-secondary p-ds-sm" data-oid="2b48a11745" data-oid-shared="true">
            <p className="min-w-0 flex-1 truncate type-caption text-foreground" data-oid="65f5541d38" data-oid-shared="true">{b.title}</p>
            <p className="type-label tabular-nums text-foreground" data-oid="526b63487d" data-oid-shared="true">{b.amount ? formatMoney(b.amount.value, b.amount.code) : "—"}</p>
          </li>
        ))}
      </ul>
      <div className="mt-ds-md flex gap-ds-sm" data-oid="b30e78e987">
        <button type="button" onClick={onConfirm} className="ds-button ds-button-primary flex-1" data-oid="6a40e0c6b0">{`Add ${found.length} to my bills`}</button>
        <button type="button" onClick={onReset} className="ds-button ds-button-secondary" data-oid="f11bbb87d4">Start over</button>
      </div>
    </div>
  )
}

function BillForm({ source, detailPrefix, initial, onAdded, submitLabel }: { source: string; detailPrefix: string; initial?: { payee?: string; amount?: number; code?: string; due?: string }; onAdded: () => void; submitLabel: string }) {
  const [payee, setPayee] = useState(initial?.payee ?? "")
  const [amount, setAmount] = useState(initial?.amount ? String(initial.amount) : "")
  const [code, setCode] = useState(initial?.code ?? "CAD")
  const [due, setDue] = useState(initial?.due ?? "")
  const valid = payee.trim() && Number(amount) > 0

  const submit = () => {
    if (!valid) return
    addBills([
      {
        id: newId(source.toLowerCase().replace(/\W+/g, "")),
        title: payee.trim(),
        detail: detailPrefix,
        source,
        amount: { value: Number(amount), code },
        due: due ? new Date(`${due}T12:00:00`) : null,
        link: null,
      },
    ])
    onAdded()
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit() }} className="flex flex-col gap-ds-md" data-oid="f7e3b80ac5" data-oid-component-root="true">
      <div className="ds-field" data-oid="4974609dc8">
        <label htmlFor="bf-payee" className="ds-field-label" data-oid="15281221a8">Payee or card</label>
        <input id="bf-payee" value={payee} onChange={(e) => setPayee(e.target.value)} placeholder="e.g. TD Visa Infinite" className="ds-input" data-oid="7004701920" />
      </div>
      <div className="ds-field" data-oid="760401e9e7">
        <label htmlFor="bf-amount" className="ds-field-label" data-oid="d1447f6ca2">Amount due</label>
        <div className="flex items-center gap-ds-sm" data-oid="36b3fb26aa">
          <input id="bf-amount" type="number" min={0} step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="ds-input min-w-0 flex-1 tabular-nums" data-oid="a51e8ad945" />
          <CurrencyPicker value={code} onChange={setCode} label="Bill currency" align="right" />
        </div>
      </div>
      <div className="ds-field" data-oid="ab9e1318f8">
        <label htmlFor="bf-due" className="ds-field-label" data-oid="32ca12a3fd">Due date</label>
        <input id="bf-due" type="date" value={due} onChange={(e) => setDue(e.target.value)} className="ds-input" data-oid="7385ca7525" />
      </div>
      <button type="submit" disabled={!valid} className="ds-button ds-button-primary disabled:opacity-50" data-oid="fd8149f63d">{submitLabel}</button>
    </form>
  )
}

function useFoundFlow() {
  const [found, setFound] = useState<DetectedBill[] | null>(null)
  const [added, setAdded] = useState<number | null>(null)
  return {
    found,
    added,
    setFound,
    confirm: () => {
      if (!found) return
      addBills(found)
      setAdded(found.length)
    },
    reset: () => {
      setFound(null)
      setAdded(null)
    },
    markAdded: (n: number) => setAdded(n),
  }
}

function GmailPanel({ onClose }: { onClose: () => void }) {
  const cal = useConnection("calendar.read")
  const flow = useFoundFlow()
  const [text, setText] = useState("")
  if (flow.added !== null) return <Added count={flow.added} onClose={onClose} />
  return (
    <div className="flex flex-col gap-ds-lg" data-oid="2aef39437f" data-oid-component-root="true">
      <div className="rounded-lg border border-border bg-secondary p-ds-md" data-oid="728c57f1cb" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:8a51059f30e5|expression:5235ad6a9fab">
        <p className="type-label text-foreground" data-oid="ed65113a91">1. Connect your Google account</p>
        <p className="mt-ds-xs type-caption text-muted-foreground" data-oid="36f089cf7f">Kinfold reads bill reminders and due dates from your Google Calendar. Read-only.</p>
        {cal.connection?.provider === "google" ? (
          <div className="mt-ds-sm flex items-center justify-between gap-ds-sm" data-oid="117f11f407">
            <p className="type-caption text-success" data-oid="1c17f4834d">{`Connected as ${cal.connection.email ?? "your Google account"}`}</p>
            <button type="button" onClick={cal.disconnect} className="ds-button ds-button-secondary" data-oid="4f281731a1">Disconnect</button>
          </div>
        ) : (
          <button type="button" onClick={() => cal.connect("google")} disabled={cal.status === "connecting"} className="ds-button ds-button-primary mt-ds-sm w-full" data-oid="64b95cada7">
            {cal.status === "connecting" ? "Connecting…" : "Connect Google"}
          </button>
        )}
        {cal.error && <p className="mt-ds-xs type-caption text-destructive" data-oid="82442988b6">{cal.error}</p>}
      </div>
      <div className="rounded-lg border border-border bg-secondary p-ds-md" data-oid="d54fa6ecdd" data-oid-text-editable="false" data-oid-text-source="element:p|element:p|expression:ca3bb909c87d">
        <p className="type-label text-foreground" data-oid="5c6958bb98">2. Paste a bill email from Gmail</p>
        <p className="mt-ds-xs type-caption text-muted-foreground" data-oid="5e0f4e39de">Open the e-bill in Gmail, copy the text and paste it here. Kinfold pulls out the amount, currency and due date.</p>
        {flow.found ? (
          <div className="mt-ds-sm" data-oid="ce85c15684"><FoundList found={flow.found} onConfirm={flow.confirm} onReset={flow.reset} /></div>
        ) : (
          <>
            <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder="Your Hydro One bill of C$142.80 is due on Jan 12…" className="ds-input mt-ds-sm w-full resize-y" data-oid="3c7a62a9d3" />
            <button type="button" disabled={!text.trim()} onClick={() => flow.setFound(parsePastedText(text, "Gmail", "Pasted from Gmail"))} className="ds-button ds-button-primary mt-ds-sm w-full disabled:opacity-50" data-oid="facfe44876">Find bills</button>
          </>
        )}
      </div>
    </div>
  )
}

function OutlookPanel({ onClose }: { onClose: () => void }) {
  const mail = useConnection("mail.read")
  return (
    <div className="flex flex-col gap-ds-md" data-oid="094bbef635" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="expression:edae2db7e0b6|expression:b5fcbb276d93">
      {mail.connection ? (
        <div className="rounded-lg border border-border bg-accent p-ds-lg" data-oid="9473aeaec5">
          <p className="type-label text-accent-foreground" data-oid="68322c5d65">{`Connected as ${mail.connection.email ?? "your Microsoft account"}`}</p>
          <p className="mt-ds-xs type-caption text-accent-foreground" data-oid="1a21ae5997">Your newest 100 emails are being scanned. Results appear under Detected bills.</p>
          <div className="mt-ds-md flex gap-ds-sm" data-oid="33b1895683">
            <button type="button" onClick={onClose} className="ds-button ds-button-primary flex-1" data-oid="75a3ce269d">See detected bills</button>
            <button type="button" onClick={mail.disconnect} className="ds-button ds-button-secondary" data-oid="d509813ae5">Disconnect</button>
          </div>
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-ds-xs" data-oid="3017ce049c">
            <li className="type-body text-foreground" data-oid="011aee1268">Works with Outlook.com, Hotmail, Live and Microsoft 365.</li>
            <li className="type-body text-muted-foreground" data-oid="67ecb202d4">Read-only: Kinfold never sends, moves or deletes email.</li>
          </ul>
          <button type="button" onClick={() => mail.connect("microsoft")} disabled={mail.status === "connecting"} className="ds-button ds-button-primary w-full" data-oid="4087a913c3">
            {mail.status === "connecting" ? "Waiting for Microsoft sign-in…" : "Connect Outlook"}
          </button>
        </>
      )}
      {mail.error && <p className="type-caption text-destructive" data-oid="1c827477a7">{mail.error}</p>}
    </div>
  )
}

function WhatsAppPanel({ onClose }: { onClose: () => void }) {
  const flow = useFoundFlow()
  const [text, setText] = useState("")
  const [fileName, setFileName] = useState("")
  const [readError, setReadError] = useState<string | null>(null)

  const onFile = async (file: File | undefined) => {
    if (!file) return
    setReadError(null)
    if (!file.name.toLowerCase().endsWith(".txt")) {
      setReadError("Please upload the .txt chat file. On iPhone, unzip the export and pick _chat.txt.")
      return
    }
    setFileName(file.name)
    flow.setFound(parseWhatsAppExport(await file.text()))
  }

  if (flow.added !== null) return <Added count={flow.added} onClose={onClose} />
  if (flow.found) return <FoundList found={flow.found} onConfirm={flow.confirm} onReset={() => { flow.reset(); setFileName("") }} />

  return (
    <div className="flex flex-col gap-ds-md" data-oid="cf12b0e537" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:ol|element:label|expression:f10bbb33d554|element:p|element:textarea|element:button">
      <ol className="flex list-decimal flex-col gap-ds-xs pl-ds-lg" data-oid="deeb068549">
        <li className="type-body text-foreground" data-oid="9d7852519e">Open the family chat in WhatsApp.</li>
        <li className="type-body text-foreground" data-oid="f7e790f118">Tap the chat name, then Export chat, then Without media.</li>
        <li className="type-body text-foreground" data-oid="f1e1198ec0">Save the file and upload it here. It's read on your device only.</li>
      </ol>
      <label className="flex cursor-pointer flex-col items-center gap-ds-sm rounded-lg border border-dashed border-border bg-secondary p-ds-lg text-center hover:bg-background" data-oid="91dcd4c76d">
        <Upload className="h-6 w-6 text-primary" data-oid="0d3b7fad82" />
        <span className="type-label text-foreground" data-oid="de53e0bdaf">{fileName || "Upload WhatsApp chat export (.txt)"}</span>
        <input type="file" accept=".txt,text/plain" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} data-oid="8da0e0cda5" />
      </label>
      {readError && <p className="type-caption text-destructive" data-oid="72a3d78301">{readError}</p>}
      <p className="text-center type-caption text-muted-foreground" data-oid="c3178bdd1a">or paste messages</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="12/14/26, 9:41 PM - Mum: Meralco bill came, ₱3,240 due Dec 27" className="ds-input w-full resize-y" data-oid="c01d57d4dd" />
      <button type="button" disabled={!text.trim()} onClick={() => {
        const parsed = parseWhatsAppExport(text)
        flow.setFound(parsed.length ? parsed : parsePastedText(text, "WhatsApp", "Pasted from WhatsApp"))
      }} className="ds-button ds-button-primary disabled:opacity-50" data-oid="9db51bf3f6">Find bills</button>
    </div>
  )
}

function SmsPanel({ onClose }: { onClose: () => void }) {
  const flow = useFoundFlow()
  const [text, setText] = useState("")
  if (flow.added !== null) return <Added count={flow.added} onClose={onClose} />
  if (flow.found) return <FoundList found={flow.found} onConfirm={flow.confirm} onReset={flow.reset} />
  return (
    <div className="flex flex-col gap-ds-md" data-oid="7d76a4f630" data-oid-component-root="true">
      <p className="type-body text-muted-foreground" data-oid="871d9b8eac">Copy one or more bill texts from your phone and paste them here, one message per line.</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder={"Tata Power: Bill of Rs. 4,200 for CA 6000123 is due on 30 Dec.\nRogers: Your bill of $95.00 is due Dec 20."} className="ds-input w-full resize-y" data-oid="1bf4f1d514" />
      <button type="button" disabled={!text.trim()} onClick={() => flow.setFound(parsePastedText(text, "SMS", "From an SMS alert"))} className="ds-button ds-button-primary disabled:opacity-50" data-oid="e102b1fae9">Find bills</button>
    </div>
  )
}

function BankPanel({ onClose }: { onClose: () => void }) {
  const [added, setAdded] = useState(false)
  if (added) return <Added count={1} onClose={onClose} />
  return (
    <div className="flex flex-col gap-ds-md" data-oid="0f6339ca94" data-oid-component-root="true">
      <p className="type-body text-muted-foreground" data-oid="374f72c5bb">Add each credit card or loan with its statement balance and due date. Kinfold will remind you before every due date.</p>
      <BillForm source="Bank / card" detailPrefix="Card or bank account" onAdded={() => setAdded(true)} submitLabel="Add card" />
    </div>
  )
}

function PaperPanel({ onClose }: { onClose: () => void }) {
  const [image, setImage] = useState<string | null>(null)
  const [progress, setProgress] = useState<number | null>(null)
  const [prefill, setPrefill] = useState<{ payee?: string; amount?: number; code?: string; due?: string } | null>(null)
  const [ocrError, setOcrError] = useState<string | null>(null)
  const [added, setAdded] = useState(false)
  const urlRef = useRef<string | null>(null)

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current) }, [])

  const onFile = async (file: File | undefined) => {
    if (!file) return
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = URL.createObjectURL(file)
    setImage(urlRef.current)
    setPrefill(null)
    setOcrError(null)
    setProgress(0)
    try {
      const { createWorker } = await import("tesseract.js")
      const worker = await createWorker("eng", 1, {
        logger: (m: { status: string; progress: number }) => {
          if (m.status === "recognizing text") setProgress(m.progress)
        },
      })
      const { data } = await worker.recognize(file)
      await worker.terminate()
      const text = data.text || ""
      const amount = findAmount(text)
      const due = findDueDate(text, new Date().getFullYear())
      const payee = text.split(/\n/).map((l) => l.trim()).find((l) => /[A-Za-z]{3,}/.test(l)) ?? ""
      setPrefill({
        payee: payee.slice(0, 60),
        amount: amount?.value,
        code: amount?.code,
        due: due ? `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, "0")}-${String(due.getDate()).padStart(2, "0")}` : undefined,
      })
    } catch {
      setOcrError("Couldn't read this photo. Fill in the details below.")
      setPrefill({})
    } finally {
      setProgress(null)
    }
  }

  if (added) return <Added count={1} onClose={onClose} />

  return (
    <div className="flex flex-col gap-ds-md" data-oid="bf4bd6b561" data-oid-component-root="true" data-oid-text-editable="false" data-oid-text-source="element:label|expression:b54b6070780c|expression:04cc08c7ef69|expression:4b8fedcd5b6b">
      <label className="relative flex min-h-40 cursor-pointer flex-col items-center justify-center gap-ds-sm overflow-hidden rounded-lg border border-dashed border-border bg-secondary p-ds-lg text-center hover:bg-background" data-oid="4ac0381056" data-oid-text-editable="false" data-oid-text-source="expression:fee6ebe7ef60|element:input">
        {image ? (
          <img src={image} alt="Bill photo" className="max-h-56 rounded-md object-contain" data-oid="f5db04e787" />
        ) : (
          <>
            <Camera className="h-7 w-7 text-primary" data-oid="9d35a6af7a" />
            <span className="type-label text-foreground" data-oid="543ae115df">Take a photo or upload a bill</span>
            <span className="type-caption text-muted-foreground" data-oid="712cfb01cb">JPG or PNG · read on your device</span>
          </>
        )}
        <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => onFile(e.target.files?.[0])} data-oid="e8a13526f6" />
      </label>
      {progress !== null && (
        <div className="flex items-center gap-ds-sm" data-oid="e30dadcbe4">
          <Loader2 className="h-4 w-4 animate-spin text-primary" data-oid="59a2e3a35b" />
          <p className="type-caption text-muted-foreground" data-oid="c62bb4d30d">{`Reading your bill… ${Math.round(progress * 100)}%`}</p>
        </div>
      )}
      {ocrError && <p className="type-caption text-destructive" data-oid="c26a74c732">{ocrError}</p>}
      {prefill && (
        <>
          <p className="flex items-center gap-ds-xs type-caption text-muted-foreground" data-oid="50bf42f6a5"><FileText className="h-3.5 w-3.5" data-oid="35ad5fddb1" />Check what we read, fix anything that's off.</p>
          <BillForm key={JSON.stringify(prefill)} source="Paper bill" detailPrefix="Scanned paper bill" initial={prefill} onAdded={() => setAdded(true)} submitLabel="Add bill" />
        </>
      )}
    </div>
  )
}

const META: Record<SourceKey, { title: string; subtitle: string }> = {
  gmail: { title: "Gmail & Google", subtitle: "Connect Google for calendar reminders, and paste bill emails from Gmail." },
  outlook: { title: "Outlook inbox", subtitle: "Connect your Microsoft account and Kinfold scans your inbox for bills." },
  whatsapp: { title: "WhatsApp family chats", subtitle: "Upload an exported chat and Kinfold finds every bill your family mentioned." },
  bank: { title: "Banks & cards", subtitle: "Track every card's balance and due date so you never miss a payment." },
  sms: { title: "SMS alerts", subtitle: "Paste utility and telecom texts. Kinfold pulls out amounts and due dates." },
  paper: { title: "Paper bills", subtitle: "Snap a photo. Kinfold reads the payee, amount and due date." },
}

export function SourceModal({ source, onClose }: { source: SourceKey | null; onClose: () => void }) {
  if (!source) return null
  const meta = META[source]
  return (
    <Modal title={meta.title} subtitle={meta.subtitle} onClose={onClose}>
      {source === "gmail" && <GmailPanel onClose={onClose} />}
      {source === "outlook" && <OutlookPanel onClose={onClose} />}
      {source === "whatsapp" && <WhatsAppPanel onClose={onClose} />}
      {source === "sms" && <SmsPanel onClose={onClose} />}
      {source === "bank" && <BankPanel onClose={onClose} />}
      {source === "paper" && <PaperPanel onClose={onClose} />}
    </Modal>
  )
}
