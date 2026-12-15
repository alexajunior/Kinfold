import { Camera, Mail, MessageCircle, Inbox, Landmark, Smartphone } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { ConnectedSources } from "./ConnectedSources"

export function SourcesSection() {
  return (
    <section id="sources" className="mx-auto max-w-7xl px-ds-lg py-ds-3xl" data-oid="42e75bcc8c" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid items-center gap-ds-3xl lg:grid-cols-12" data-oid="61829b66ed">
        <div className="relative lg:col-span-6" data-oid="09fc42a365">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted shadow-2xl shadow-foreground/10" data-oid="3c3e3200ca">
            <img
              src={assetPath("mercury-stock/adobe-stock-341842051-1eb1f47fbcf4.jpg")}
              alt="Woman video chatting with her family abroad from home"
              className="h-full w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true }} data-oid="aed9756625"
            />
          </div>
          <div className="absolute bottom-ds-lg left-ds-lg right-ds-lg rounded-lg border border-card bg-card p-ds-md shadow-xl backdrop-blur-2xl" data-oid="5c30912308">
            <p className="type-caption uppercase text-muted-foreground" data-oid="4e420d705c">Just detected</p>
            <p className="mt-ds-xs type-label text-foreground" data-oid="dc95eaf191">Dad forwarded a property tax notice — £412 due Jan 31. Want me to schedule it?</p>
            <div className="mt-ds-sm flex gap-ds-sm" data-oid="6e4a780174">
              <button type="button" className="ds-button ds-button-primary" data-oid="9b63d1ed77">Schedule</button>
              <button type="button" className="ds-button ds-button-secondary" data-oid="6414f8320b">Remind me</button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6" data-oid="021ede28a9">
          <p className="type-label text-primary" data-oid="b927aaa870">Connect once</p>
          <h2 className="mt-ds-sm font-display text-[48px] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground" data-oid="07067967fb">It reads where your bills already land.</h2>
          <p className="mt-ds-lg type-body text-muted-foreground" data-oid="7f509c9fdb">Link the places your family actually talks about money. Kinfold's AI extracts the payee, amount, currency and due date — and asks you when it isn't sure.</p>

          <ul className="mt-ds-xl grid gap-ds-sm sm:grid-cols-2" data-oid="6348add2d5">
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="bb110ad441">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-destructive/10 text-destructive" data-oid="e110025456"><Mail className="h-5 w-5" data-oid="d6b551f775" /></span>
              <div data-oid="f1b8389a45">
                <p className="type-label text-foreground" data-oid="a4c6ea19fd">Gmail</p>
                <p className="type-caption text-muted-foreground" data-oid="3a1d76c75a">Statements & e-bills</p>
              </div>
            </li>
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="cf4e8edb50">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-success/10 text-success" data-oid="de6eebc406"><MessageCircle className="h-5 w-5" data-oid="21d5d9fdaf" /></span>
              <div data-oid="5d1187a533">
                <p className="type-label text-foreground" data-oid="75527a40c6">WhatsApp</p>
                <p className="type-caption text-muted-foreground" data-oid="acdd72ac71">Family chats & voice notes</p>
              </div>
            </li>
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="c41c57d856">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary" data-oid="5e8f8e1b51"><Inbox className="h-5 w-5" data-oid="91afcf2363" /></span>
              <div data-oid="67f996eadf">
                <p className="type-label text-foreground" data-oid="2c95963364">Outlook</p>
                <p className="type-caption text-muted-foreground" data-oid="4bb46a0c96">Work & school inboxes</p>
              </div>
            </li>
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="4e09cc1e9e">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground" data-oid="8e665130c8"><Landmark className="h-5 w-5" data-oid="a85d4b34a8" /></span>
              <div data-oid="3f01d105a8">
                <p className="type-label text-foreground" data-oid="b010deeee9">Banks & cards</p>
                <p className="type-caption text-muted-foreground" data-oid="e14ac07d03">Balances & due dates</p>
              </div>
            </li>
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="d4b0c49c1a">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-warning/15 text-warning-foreground" data-oid="1cd76d306f"><Smartphone className="h-5 w-5" data-oid="c0ac75e83d" /></span>
              <div data-oid="53bd22ceb4">
                <p className="type-label text-foreground" data-oid="916b37f2bf">SMS alerts</p>
                <p className="type-caption text-muted-foreground" data-oid="d7c95ae711">Utility & telecom texts</p>
              </div>
            </li>
            <li className="flex items-center gap-ds-md rounded-lg border border-card bg-card p-ds-md backdrop-blur-2xl" data-oid="8bb28db460">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-muted text-foreground" data-oid="e81fae9c47"><Camera className="h-5 w-5" data-oid="b5eb597e07" /></span>
              <div data-oid="5517c8e396">
                <p className="type-label text-foreground" data-oid="1cb71adebd">Paper bills</p>
                <p className="type-caption text-muted-foreground" data-oid="9811dbe642">Snap a photo, done</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <ConnectedSources />
    </section>
  )
}
