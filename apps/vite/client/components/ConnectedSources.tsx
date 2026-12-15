import { useCallback, useEffect, useState } from "react"
import { CalendarDays, ExternalLink, Inbox, Landmark, Loader2, Mail, MessageCircle, RefreshCw, ScanSearch, Trash2 } from "lucide-react"
import { removeBill, useAddedBills } from "../lib/billStore"
import { run, useConnection } from "../lib/mercury-connect"
import { findAmount, findDueDate, looksLikeBill, type DetectedBill } from "../lib/billDetect"
import { convert, formatMoney } from "../lib/currencies"

const SAMPLE_BILLS: DetectedBill[] = [
  { id: "s1", title: "Your Amex statement is ready", detail: "American Express · minimum payment due", source: "Outlook inbox", amount: { value: 1240, code: "CAD" }, due: new Date(2026, 11, 16), link: null },
  { id: "s2", title: "Term 3 fee reminder", detail: "Delhi Public School · tuition", source: "Outlook inbox", amount: { value: 48500, code: "INR" }, due: new Date(2026, 11, 22), link: null },
  { id: "s3", title: "Pay Meralco bill", detail: "Calendar reminder · Mum's electricity", source: "Google Calendar", amount: { value: 3240, code: "PHP" }, due: new Date(2026, 11, 27), link: null },
]

type ScanState = {
  bills: DetectedBill[]
  sample: boolean
  scannedMail: number
  scannedEvents: number
  fetchedAt: number | null
}

function fmtDate(d: Date | null) {
  return d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "No date found"
}

export function ConnectedSources() {
  const mail = useConnection("mail.read")
  const cal = useConnection("calendar.read")
  const [home] = useState("CAD")
  const addedBills = useAddedBills()
  const [scanning, setScanning] = useState(false)
  const [scanError, setScanError] = useState<string | null>(null)
  const [scan, setScan] = useState<ScanState>({ bills: SAMPLE_BILLS, sample: true, scannedMail: 0, scannedEvents: 0, fetchedAt: null })

  const mailKey = mail.connection ? `${mail.connection.provider}:${mail.connection.email}` : "none"
  const calKey = cal.connection ? `${cal.connection.provider}:${cal.connection.email}` : "none"

  const doScan = useCallback(async () => {
    setScanning(true)
    setScanError(null)
    try {
      const now = new Date()
      const from = new Date(now.getTime() - 7 * 864e5).toISOString()
      const to = new Date(now.getTime() + 60 * 864e5).toISOString()
      const [m, c] = await Promise.all([run("mail.list", { max: 100 }), run("calendar.listEvents", { from, to, max: 100 })])

      if (m.sample && c.sample) {
        setScan({ bills: SAMPLE_BILLS, sample: true, scannedMail: 0, scannedEvents: 0, fetchedAt: m.fetchedAt })
        return
      }

      const bills: DetectedBill[] = []
      if (!m.sample) {
        for (const msg of m.data.messages) {
          const text = `${msg.subject} ${msg.preview}`
          if (!looksLikeBill(text)) continue
          const received = new Date(msg.receivedAt)
          bills.push({
            id: `mail-${msg.id}`,
            title: msg.subject || "(no subject)",
            detail: msg.from?.name || msg.from?.email || "Unknown sender",
            source: "Outlook inbox",
            amount: findAmount(text),
            due: findDueDate(text, received.getFullYear()),
            link: msg.webLink,
          })
        }
      }
      if (!c.sample) {
        const calSource = cal.connection?.provider === "google" ? "Google Calendar" : "Outlook Calendar"
        for (const ev of c.data.events) {
          const text = `${ev.title} ${ev.location ?? ""}`
          if (!looksLikeBill(text)) continue
          bills.push({
            id: `cal-${ev.id}`,
            title: ev.title,
            detail: ev.location || "Calendar reminder",
            source: calSource,
            amount: findAmount(text),
            due: new Date(ev.start),
            link: ev.webLink,
          })
        }
      }
      bills.sort((a, b) => (a.due?.getTime() ?? Infinity) - (b.due?.getTime() ?? Infinity))
      setScan({
        bills,
        sample: false,
        scannedMail: m.sample ? 0 : m.data.messages.length,
        scannedEvents: c.sample ? 0 : c.data.events.length,
        fetchedAt: Date.now(),
      })
    } catch (err) {
      setScanError(err instanceof Error ? err.message : "Could not scan. Try again.")
    } finally {
      setScanning(false)
    }
  }, [cal.connection?.provider])

  useEffect(() => {
    doScan()
  }, [mailKey, calKey, doScan])

  const addedIds = new Set(addedBills.map((b) => b.id))
  const showSample = scan.sample && addedBills.length === 0
  const allBills = [...addedBills, ...(scan.sample ? (showSample ? SAMPLE_BILLS : []) : scan.bills)].sort(
    (a, b) => (a.due?.getTime() ?? Infinity) - (b.due?.getTime() ?? Infinity),
  )

  return (
    <div className="mt-ds-3xl rounded-xl border border-card bg-card p-ds-lg shadow-2xl shadow-primary/10 backdrop-blur-2xl lg:p-ds-xl" data-oid="f9cb243f8f" data-oid-component-root="true">
      <div className="flex flex-wrap items-end justify-between gap-ds-md" data-oid="6f7f343437">
        <div className="max-w-2xl" data-oid="70ae872ba5">
          <p className="type-label text-primary" data-oid="be89ed65bf">Live connections</p>
          <h3 className="mt-ds-sm type-heading text-foreground" data-oid="b7ff72b5df">Connect your real inbox and calendar</h3>
          <p className="mt-ds-sm type-body text-muted-foreground" data-oid="747e685fa1">Kinfold scans your newest emails and the next 60 days of calendar events for bills, amounts and due dates. Read-only. Nothing is paid without you.</p>
        </div>
        <button type="button" onClick={doScan} disabled={scanning} className="ds-button ds-button-secondary flex items-center gap-ds-sm" data-oid="fdd11747ad" data-oid-text-editable="false" data-oid-text-source="expression:ab75c967e9f5|text">
          {scanning ? <Loader2 className="h-4 w-4 animate-spin" data-oid="1f0c009816" /> : <RefreshCw className="h-4 w-4" data-oid="e5342b0bf1" />}
          Scan again
        </button>
      </div>

      <div className="mt-ds-xl grid gap-ds-md lg:grid-cols-3" data-oid="b62add3e04">
        <div className="flex flex-col rounded-lg border border-border bg-secondary p-ds-lg" data-oid="f939d94faf" data-oid-text-editable="false" data-oid-text-source="element:div|expression:01222b1b7caf|expression:154e38f86901">
          <div className="flex items-center gap-ds-md" data-oid="da2972c253">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary" data-oid="9c5380b6c3"><Inbox className="h-5 w-5" data-oid="ecdd483acd" /></span>
            <div data-oid="9ada6924b0">
              <h4 className="type-label text-foreground" data-oid="561989b648">Outlook inbox</h4>
              <p className="type-caption text-muted-foreground" data-oid="70c11dd31a">Outlook.com, Hotmail, Microsoft 365</p>
            </div>
          </div>
          {mail.connection ? (
            <div className="mt-auto pt-ds-md" data-oid="6e8ab1802b">
              <p className="type-caption text-success" data-oid="c960f1c9bb" data-oid-text-editable="false" data-oid-text-source="text|expression:ea15bae7fb3d">Connected as {mail.connection.email ?? "your Microsoft account"}</p>
              <button type="button" onClick={mail.disconnect} className="ds-button ds-button-secondary mt-ds-sm w-full" data-oid="358faae8bc">Disconnect</button>
            </div>
          ) : (
            <div className="mt-auto pt-ds-md" data-oid="246d2c0d4e">
              <button type="button" onClick={() => mail.connect("microsoft")} disabled={mail.status === "connecting"} className="ds-button ds-button-primary w-full" data-oid="48b25d93a1">
                {mail.status === "connecting" ? "Connecting…" : "Connect Outlook"}
              </button>
            </div>
          )}
          {mail.error && <p className="mt-ds-sm type-caption text-destructive" data-oid="f708c9bad4">{mail.error}</p>}
        </div>

        <div className="flex flex-col rounded-lg border border-border bg-secondary p-ds-lg" data-oid="13adfed433" data-oid-text-editable="false" data-oid-text-source="element:div|expression:4e9240e22d90|expression:ea6bd0625416">
          <div className="flex items-center gap-ds-md" data-oid="2f245c6e43">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground" data-oid="f0d3b66e80"><CalendarDays className="h-5 w-5" data-oid="8076ebc8e3" /></span>
            <div data-oid="70cbd07852">
              <h4 className="type-label text-foreground" data-oid="599ed51f14">Calendar reminders</h4>
              <p className="type-caption text-muted-foreground" data-oid="ee40f13a3b">Bill reminders and due dates you've saved</p>
            </div>
          </div>
          {cal.connection ? (
            <div className="mt-auto pt-ds-md" data-oid="fbd3cbf4e4">
              <p className="type-caption text-success" data-oid="2ad7380490" data-oid-text-editable="false" data-oid-text-source="expression:2160ce8f460f|text|expression:1b636e0365f3">{cal.connection.provider === "google" ? "Google Calendar" : "Outlook Calendar"} · {cal.connection.email ?? "connected"}</p>
              <button type="button" onClick={cal.disconnect} className="ds-button ds-button-secondary mt-ds-sm w-full" data-oid="b51c32b565">Disconnect</button>
            </div>
          ) : (
            <div className="mt-auto flex gap-ds-sm pt-ds-md" data-oid="2aeba9639f">
              <button type="button" onClick={() => cal.connect("google")} disabled={cal.status === "connecting"} className="ds-button ds-button-primary flex-1" data-oid="a31b096fe9">Connect Google Calendar</button>
              <button type="button" onClick={() => cal.connect("microsoft")} disabled={cal.status === "connecting"} className="ds-button ds-button-secondary flex-1" data-oid="9e32013c4f">Outlook Calendar</button>
            </div>
          )}
          {cal.error && <p className="mt-ds-sm type-caption text-destructive" data-oid="ee87f1437e">{cal.error}</p>}
        </div>

        <div className="flex flex-col rounded-lg border border-dashed border-border bg-muted/50 p-ds-lg" data-oid="4605a727dc">
          <h4 className="type-label text-foreground" data-oid="f6795554d6">Added by you</h4>
          <ul className="mt-ds-sm flex flex-col gap-ds-sm" data-oid="546ab35f99">
            <li className="flex items-center gap-ds-sm type-caption text-muted-foreground" data-oid="831b7a69cd"><Mail className="h-4 w-4" data-oid="70884df692" />Gmail emails, pasted in</li>
            <li className="flex items-center gap-ds-sm type-caption text-muted-foreground" data-oid="a9c85913fa"><MessageCircle className="h-4 w-4" data-oid="f953c7dcd8" />WhatsApp chat exports and SMS</li>
            <li className="flex items-center gap-ds-sm type-caption text-muted-foreground" data-oid="b2dde8f33a"><Landmark className="h-4 w-4" data-oid="9ee7200595" />Cards and scanned paper bills</li>
          </ul>
          <p className="mt-auto pt-ds-md type-caption text-foreground" data-oid="c54d875005">{`${addedBills.length} bill${addedBills.length === 1 ? "" : "s"} saved on this device`}</p>
        </div>
      </div>

      <div className="mt-ds-xl" data-oid="86705284b7" data-oid-text-editable="false" data-oid-text-source="element:div|expression:530fa4b14d21|expression:2cfa96fc00e3">
        <div className="flex flex-wrap items-center justify-between gap-ds-sm" data-oid="b4cc87049f" data-oid-text-editable="false" data-oid-text-source="element:h4|expression:b27ab3f7ea3c">
          <h4 className="flex items-center gap-ds-sm type-label text-foreground" data-oid="0610b5b801"><ScanSearch className="h-4 w-4 text-primary" data-oid="866dca4358" />Detected bills</h4>
          {showSample ? (
            <span className="rounded-full bg-warning/15 px-ds-md py-ds-xs type-caption text-foreground" data-oid="5ee270920c">Sample data · connect an account to scan your own</span>
          ) : (
            <p className="type-caption text-muted-foreground" data-oid="0606b9dcc7">{scan.sample ? `${addedBills.length} added by you` : `Scanned ${scan.scannedMail} emails and ${scan.scannedEvents} events · ${allBills.length} bills`}</p>
          )}
        </div>
        {scanError && <p className="mt-ds-sm type-caption text-destructive" data-oid="586559efd6">{scanError}</p>}

        {allBills.length === 0 ? (
          <p className="mt-ds-md rounded-lg border border-border bg-secondary p-ds-lg type-body text-muted-foreground" data-oid="9540f65225">No bills found in your latest emails or upcoming events. Try adding a calendar reminder like “Pay rent ₹25,000” and scan again.</p>
        ) : (
          <ul className="mt-ds-md flex flex-col gap-ds-sm" data-oid="66ddd097d7">
            {allBills.map((bill, index) => (
              <li key={bill.id} data-index={index} className="flex items-center gap-ds-md rounded-lg border border-border bg-secondary p-ds-md" data-oid="d13f772a1b" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:span|element:div|element:p|element:div|expression:3ad4036628af">
                <span className="flex h-11 w-28 shrink-0 items-center justify-center rounded-md bg-muted type-caption text-muted-foreground" data-oid="2a4ea003b8" data-oid-shared="true">{bill.source}</span>
                <div className="min-w-0 flex-1" data-oid="596c0898e7" data-oid-shared="true">
                  <p className="truncate type-label text-foreground" data-oid="889c6b1fe5" data-oid-shared="true">{bill.title}</p>
                  <p className="truncate type-caption text-muted-foreground" data-oid="06f2860081" data-oid-shared="true">{bill.detail}</p>
                </div>
                <p className="w-28 type-caption text-muted-foreground" data-oid="3e59189beb" data-oid-shared="true">{fmtDate(bill.due)}</p>
                <div className="w-40 text-right" data-oid="51f952583c" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:p|expression:c8bfcf8a88a0">
                  <p className="font-display text-[18px] font-extrabold tabular-nums text-foreground" data-oid="3deb1ca3d8" data-oid-shared="true">{bill.amount ? formatMoney(bill.amount.value, bill.amount.code) : "Amount unclear"}</p>
                  {bill.amount && bill.amount.code !== home && <p className="type-caption tabular-nums text-muted-foreground" data-oid="7dcbafbdc5" data-oid-shared="true">{`≈ ${formatMoney(convert(bill.amount.value, bill.amount.code, home), home)}`}</p>}
                </div>
                {addedIds.has(bill.id) ? (
                  <button type="button" onClick={() => removeBill(bill.id)} aria-label={`Remove ${bill.title}`} className="ds-button ds-button-secondary flex items-center gap-ds-xs" data-oid="d0fecdc0f4" data-oid-shared="true"><Trash2 className="h-3.5 w-3.5" data-oid="04c936017b" data-oid-shared="true" />Remove</button>
                ) : bill.link ? (
                  <a href={bill.link} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary flex items-center gap-ds-xs" data-oid="108939d717" data-oid-shared="true">Open<ExternalLink className="h-3.5 w-3.5" data-oid="0976ca5698" data-oid-shared="true" /></a>
                ) : (
                  <button type="button" className="ds-button ds-button-primary" data-oid="67a8ee3329" data-oid-shared="true">Review</button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
