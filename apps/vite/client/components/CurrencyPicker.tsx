import { useEffect, useMemo, useRef, useState } from "react"
import { Check, ChevronDown, Search } from "lucide-react"
import { CURRENCIES } from "../lib/currencies"

type Props = {
  value: string
  onChange: (code: string) => void
  label: string
  align?: "left" | "right"
}

export function CurrencyPicker({ value, onChange, label, align = "left" }: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const current = CURRENCIES.find((c) => c.code === value)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CURRENCIES
    return CURRENCIES.filter((c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.symbol.toLowerCase() === q)
  }, [query])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const pick = (code: string) => {
    onChange(code)
    setOpen(false)
    setQuery("")
  }

  return (
    <div ref={rootRef} className="relative" data-oid="8a6ff24a4a" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:button|expression:dfcfe8536a00">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-ds-sm rounded-full border border-border bg-card px-ds-md py-ds-sm type-label text-foreground shadow-sm backdrop-blur-xl hover:bg-background" data-oid="385a737185" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
      >
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-muted px-ds-xs type-caption text-muted-foreground" data-oid="0cee392727" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{current?.symbol ?? value}</span>
        <span data-oid="6ce36a26ff" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{value}</span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" data-oid="956954b1b6" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
      </button>

      {open && (
        <div
          className={`absolute z-50 mt-ds-sm w-80 rounded-lg border border-border bg-popover p-ds-sm shadow-2xl shadow-foreground/10 backdrop-blur-2xl ${align === "right" ? "right-0" : "left-0"}`} data-oid="8dd15ce94b" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
        >
          <div className="flex items-center gap-ds-sm rounded-full bg-muted px-ds-md py-ds-sm" data-oid="09db87ed4a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" data-oid="17ba50b611" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${CURRENCIES.length} currencies`}
              aria-label="Search currencies"
              className="w-full bg-transparent type-label text-foreground outline-none placeholder:text-muted-foreground" data-oid="2fb7ee8e3a" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-attr-dynamic="placeholder"
            />
          </div>
          <ul role="listbox" aria-label={label} className="ds-listbox mt-ds-sm max-h-72 overflow-y-auto" data-oid="e2adb64e03" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:6574086fd51b|expression:1ddacddd8864">
            {filtered.map((c, index) => (
              <li
                key={c.code}
                role="option"
                data-index={index}
                aria-selected={c.code === value}
                onClick={() => pick(c.code)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    pick(c.code)
                  }
                }}
                tabIndex={0}
                className="ds-listbox-option flex cursor-pointer items-center gap-ds-sm" data-oid="db601cbb45" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:span|element:span|element:span|expression:eb829b2b404d"
              >
                <span className="w-10 shrink-0 type-label text-foreground" data-oid="9dfec3cb97" data-oid-shared="true">{c.code}</span>
                <span className="min-w-0 flex-1 truncate type-caption text-muted-foreground" data-oid="8f53401b6e" data-oid-shared="true">{c.name}</span>
                <span className="type-caption text-muted-foreground" data-oid="cc35f19bb8" data-oid-shared="true">{c.symbol}</span>
                {c.code === value && <Check className="h-4 w-4 text-primary" data-oid="6f2f29e9bd" data-oid-shared="true" />}
              </li>
            ))}
            {filtered.length === 0 && <li className="p-ds-md type-caption text-muted-foreground" data-oid="1ec9a103d5" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:7cd9148ec5a5|text">No currency matches “{query}”</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
