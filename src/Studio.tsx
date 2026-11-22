import { useState } from "react";
import {
  ScanLine,
  ArrowRight,
  FileUp,
  Download,
  FileText,
  ListTree,
} from "lucide-react";
import {
  Case,
  steps,
  categories,
  initialCases,
  decompose,
  exportCase,
  color,
  sources,
} from "./data";
import { Emblem } from "./Brand";
export function Studio({
  submit,
  seed,
}: {
  submit: (s: string, cat: string, ctx: string) => void;
  seed: string;
}) {
  const [text, set] = useState(seed),
    [cat, setCat] = useState(categories[0]),
    [ctx, setCtx] = useState(""),
    [type, setType] = useState("Claim"),
    [busy, setBusy] = useState(false),
    [err, error] = useState("");
  const url = /^https?:\/\//i.test(text.trim());
  return (
    <div className="workgrid">
      <form
        className="panel form"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim().length < 12)
            return error("Enter a claim with at least 12 characters.");
          if (type === "URL" && !url)
            return error("Use a complete http or https URL.");
          setBusy(true);
          setTimeout(() => submit(text.trim(), cat, ctx), 800);
        }}
      >
        <div className="eyebrow">INTAKE / 01</div>
        <h2>Claim submission</h2>
        <p>Start with the exact words of the claim, or its original source.</p>
        <div className="tabs">
          {["Claim", "Headline", "Article", "URL", "Document"].map((x) => (
            <button
              type="button"
              className={type === x ? "sel" : ""}
              key={x}
              onClick={() => {
                setType(x);
                error("");
              }}
            >
              {x}
            </button>
          ))}
        </div>
        {type === "Document" && (
          <label className="upload">
            <FileUp />
            Upload plain text (.txt, max 100 KB)
            <input
              type="file"
              accept=".txt,text/plain"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (f.size > 100000 || !f.name.toLowerCase().endsWith(".txt"))
                  return error("Choose a .txt file smaller than 100 KB.");
                set((await f.text()).slice(0, 20000));
                error("");
              }}
            />
          </label>
        )}
        <label>
          {type === "URL" ? "Website URL" : "Claim to investigate"}
          <textarea
            value={text}
            maxLength={20000}
            rows={5}
            onChange={(e) => set(e.target.value)}
            placeholder={
              type === "URL"
                ? "https://…"
                : "Paste a headline, social media claim or article text…"
            }
          />
        </label>
        <small>
          Detected format:{" "}
          {url
            ? "Website URL"
            : text.length > 300
              ? "Article text"
              : type === "Document"
                ? "Document text"
                : "Short claim"}
        </small>
        <label>
          Investigation category
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {categories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Additional context <small>Optional</small>
          <textarea
            rows={2}
            value={ctx}
            maxLength={2000}
            onChange={(e) => setCtx(e.target.value)}
            placeholder="Where did you encounter this claim?"
          />
        </label>
        {err && (
          <p role="alert" className="error">
            {err}
          </p>
        )}
        <button className="primary" disabled={busy}>
          {busy ? <Emblem /> : <ScanLine size={16} />}
          {busy ? "Preparing case…" : "Analyze Claim"}
          <ArrowRight size={15} />
        </button>
      </form>
      <aside className="stack">
        <section className="panel">
          <div className="eyebrow">PROCESS PREVIEW</div>
          <h2>Investigation workflow</h2>
          {steps.map((s, i) => (
            <div className="step" key={s}>
              <b>0{i + 1}</b>
              {s}
            </div>
          ))}
          <p>
            Offline research mode. Evidence retrieval is manual; unsupported
            claims remain unverified.
          </p>
        </section>
        <section className="panel">
          <h2>Example claims</h2>
          {initialCases.slice(0, 2).map((c) => (
            <button
              className="example"
              key={c.id}
              onClick={() => {
                set(c.title);
                setCat(c.category);
                setType("Claim");
              }}
            >
              {c.title}
              <ArrowRight size={14} />
            </button>
          ))}
        </section>
      </aside>
    </div>
  );
}
export function Report({ c, go }: { c: Case; go: (s: string) => void }) {
  const source = c.source == null ? null : sources[c.source];
  const picks = (r: RegExp) =>
    [...new Set(c.title.match(r) || [])].join(", ") || "None identified";
  return (
    <div className="stack">
      <section className="panel">
        <div className="panelhead">
          <span className="eyebrow">
            <Emblem />
            {c.id} / CASE REPORT
          </span>
          <button className="secondary" onClick={() => exportCase(c)}>
            <Download size={14} />
            Export report
          </button>
        </div>
        <h2 className="reporttitle">{c.title}</h2>
        <span className="badge" style={{ color: color[c.status] }}>
          <i />
          {c.status}
        </span>
        <p>{c.context || "No additional context supplied."}</p>
      </section>
      <div className="workgrid">
        <section className="panel">
          <h2>
            <ListTree />
            Claim decomposition
          </h2>
          {decompose(c.title).map((s, i) => (
            <div className="passage" key={i}>
              <small>
                SUBCLAIM {i + 1} / {c.status.toUpperCase()}
              </small>
              <p>{s}</p>
            </div>
          ))}
          <h2>
            <FileText />
            Evidence summary
          </h2>
          <p>
            {source
              ? source.passage
              : "No independently verified evidence has been attached to this case. The verdict is withheld."}
          </p>
          {source && (
            <a href={source.url} target="_blank" rel="noreferrer">
              Read original source ↗
            </a>
          )}
        </section>
        <section className="panel">
          <h2>Extraction notes</h2>
          {Object.entries({
            Category: c.category,
            "Named entities": picks(/\b[A-Z][a-z]+(?:-[0-9]+)?\b/g),
            Organizations: picks(/\b(?:[A-Z]{2,}|SpaceX)\b/g),
            Locations: picks(/\b(?:India|Delhi|Moon|Earth|Europe|Asia)\b/g),
            Dates: picks(/\b(?:19|20)\d{2}\b/g),
            Numbers: picks(/\d+(?:\.\d+)?%?/g),
          }).map(([k, v]) => (
            <div className="statline" key={k}>
              {k}
              <b>{v}</b>
            </div>
          ))}
          <button className="link" onClick={() => go("Truth Timeline")}>
            Inspect timeline <ArrowRight size={14} />
          </button>
        </section>
      </div>
    </div>
  );
}
