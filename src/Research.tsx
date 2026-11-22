import { useState } from "react";
import { ReactFlow, Controls, Background } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Search,
  ArrowUpRight,
  Globe,
  BookOpen,
  ChevronDown,
  TerminalSquare,
} from "lucide-react";
import { sources, Case, color } from "./data";
import { Directory, Charts } from "./Dashboard";
export function Research({
  page,
  cases,
  current,
  pick,
  light,
  theme,
}: {
  page: string;
  cases: Case[];
  current: Case;
  pick: (c: Case) => void;
  light: boolean;
  theme: () => void;
}) {
  const [q, query] = useState(""),
    [filter, change] = useState("All"),
    [sort, order] = useState("Newest first"),
    [template, setTemplate] = useState("Decompose"),
    [input, setInput] = useState(current.title),
    [output, setOutput] = useState(""),
    [node, setNode] = useState("");
  const term = q.toLowerCase();
  if (page === "Investigation History")
    return (
      <section className="panel">
        <h2>Case archive</h2>
        <div className="filters">
          <Search size={16} />
          <input
            aria-label="Search case archive"
            placeholder="Search by claim or case ID…"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <select
            aria-label="Filter verdict"
            value={filter}
            onChange={(e) => change(e.target.value)}
          >
            {["All", "Verified", "Misleading", "Unverified"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <Directory
          cases={cases.filter(
            (c) =>
              (c.title + c.id).toLowerCase().includes(term) &&
              (filter === "All" || filter === c.status),
          )}
          onPick={pick}
        />
        {!cases.some(
          (c) =>
            (c.title + c.id).toLowerCase().includes(term) &&
            (filter === "All" || filter === c.status),
        ) && <p>No cases match your filters.</p>}
      </section>
    );
  if (page === "Evidence Center") {
    const found = cases
      .filter(
        (c) =>
          filter === "All" ||
          (c.source == null
            ? "Unverified information"
            : sources[c.source].relation) === filter,
      )
      .filter((c) =>
        (c.title + (c.source == null ? "" : sources[c.source].name))
          .toLowerCase()
          .includes(term),
      )
      .sort((a, b) =>
        sort === "Newest first"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date),
      );
    return (
      <>
        <div className="filters">
          <Search size={16} />
          <input
            aria-label="Search evidence"
            placeholder="Search evidence and sources…"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <select
            aria-label="Sort evidence"
            value={sort}
            onChange={(e) => order(e.target.value)}
          >
            <option>Newest first</option>
            <option>Oldest first</option>
          </select>
        </div>
        <div className="tabs">
          {[
            "All",
            "Supporting evidence",
            "Contradicting evidence",
            "Unverified information",
          ].map((s) => (
            <button
              key={s}
              onClick={() => change(s)}
              className={s === filter ? "sel" : ""}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="researchgrid">
          {found.map((c) => {
            const s = c.source == null ? null : sources[c.source];
            return (
              <article className="panel" key={c.id}>
                <div className="eyebrow" style={{ color: color[c.status] }}>
                  {s?.relation || "Unverified information"}
                </div>
                <h2>{s?.name || "Unattributed claim"}</h2>
                <small>
                  {s?.type || "Source not supplied"} · {s?.date || c.date}
                </small>
                <blockquote>{s?.passage || c.context || c.title}</blockquote>
                <p>
                  {s
                    ? "Reference summary · Directly relevant"
                    : "Relevance not assessed"}
                </p>
                <div className="between">
                  <button className="link" onClick={() => pick(c)}>
                    {c.id} <ArrowUpRight size={14} />
                  </button>
                  {s && (
                    <a href={s.url} rel="noreferrer" target="_blank">
                      Original reference ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {!found.length && <p>No matching evidence. Try another filter.</p>}
      </>
    );
  }
  if (page === "Source Intelligence")
    return (
      <div className="stack">
        <p className="intro">
          Compare provenance, attribution and references. Source quality is
          described, not scored.
        </p>
        {sources.map((s, i) => (
          <section className="panel" key={s.name}>
            <div className="panelhead">
              <h2>
                <Globe />
                {s.name}
              </h2>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.domain} ↗
              </a>
            </div>
            <div className="sourcecols">
              {[
                ["Classification", "Primary / institutional"],
                ["Publication type", s.type],
                ["Quality indicator", "Identifiable publisher"],
                ["Publication", s.date],
              ].map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <p>{v}</p>
                </div>
              ))}
            </div>
            <Directory
              cases={cases.filter((c) => c.source === i)}
              onPick={pick}
            />
          </section>
        ))}
      </div>
    );
  if (page === "Truth Timeline") {
    const events =
      current.source === 0
        ? [
            [
              "2023-07-14",
              "Mission launch",
              "Chandrayaan-3 launched from the Satish Dhawan Space Centre.",
            ],
            [
              "2023-08-05",
              "Lunar orbit insertion",
              "The mission entered lunar orbit.",
            ],
            [
              "2023-08-23",
              "Landing confirmed",
              "The lander touched down on the lunar surface.",
            ],
          ]
        : [];
    events.push([
      current.date,
      "Case review",
      current.context || "Claim submitted for manual review.",
    ]);
    return (
      <section className="panel">
        <div className="eyebrow">{current.id} / CHRONOLOGY</div>
        <h2>{current.title}</h2>
        <div className="timeline">
          {events.map(([d, t, b], i) => (
            <details key={i} open={i === 0}>
              <summary>
                <small>{d}</small>
                {t}
                <ChevronDown size={15} />
              </summary>
              <p>{b}</p>
            </details>
          ))}
        </div>
        {current.source != null && (
          <a
            href={sources[current.source].url}
            target="_blank"
            rel="noreferrer"
          >
            Review source documentation ↗
          </a>
        )}
      </section>
    );
  }
  if (page === "Investigation Network") {
    const labels = [
      current.id,
      current.title,
      current.source == null ? "Evidence needed" : sources[current.source].name,
      current.status,
    ];
    return (
      <section className="panel">
        <h2>Case relationship map</h2>
        <p>Select a node to inspect its relationship to the case.</p>
        <div className="network">
          <ReactFlow
            className={light ? "light" : "dark"}
            nodes={labels.map((s, i) => ({
              id: String(i),
              position: {
                x: i === 0 ? 140 : i === 1 ? 0 : i === 2 ? 280 : 140,
                y: i === 0 ? 0 : i === 3 ? 250 : 125,
              },
              data: { label: s },
              style: {
                background: "var(--panel)",
                color: "var(--text)",
                border: "1px solid #368bff",
                width: 200,
                fontSize: 13,
              },
            }))}
            edges={[
              [0, 1],
              [0, 2],
              [1, 3],
              [2, 3],
            ].map(([a, b]) => ({
              id: a + "-" + b,
              source: String(a),
              target: String(b),
            }))}
            fitView
            nodesConnectable={false}
            nodesDraggable={false}
            onNodeClick={(_, n) =>
              setNode(
                [
                  "Case identifier",
                  "Original claim",
                  "Evidence reference",
                  "Review status",
                ][Number(n.id)] +
                  ": " +
                  n.data.label,
              )
            }
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
        {node && <p aria-live="polite">{node}</p>}
      </section>
    );
  }
  if (page === "Prompt Laboratory") {
    const prompts: Record<string, string> = {
      Decompose:
        "Split the claim into independently testable statements. Preserve dates, quantities and attribution. Return a numbered list.",
      Retrieve:
        "Identify primary sources needed to assess each statement. Propose search queries; do not invent citations.",
      Evaluate:
        "Compare available evidence with each statement. Explain uncertainty and withhold a verdict when evidence is insufficient.",
    };
    return (
      <section className="panel form">
        <div className="eyebrow">PROMPT ENGINEERING / SANDBOX</div>
        <h2>
          <TerminalSquare />
          Prompt workbench
        </h2>
        <p>
          Build a research instruction for a future model run. No model is
          called.
        </p>
        <div className="tabs">
          {Object.keys(prompts).map((x) => (
            <button
              className={template === x ? "sel" : ""}
              key={x}
              onClick={() => {
                setTemplate(x);
                setOutput("");
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <label>
          Input claim
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setOutput("");
            }}
            rows={4}
          />
        </label>
        <button
          className="primary"
          disabled={!input.trim()}
          onClick={() => setOutput(prompts[template] + "\n\nClaim:\n" + input)}
        >
          Compile prompt
        </button>
        {output && (
          <div className="passage">
            <small>COMPILED INSTRUCTION</small>
            <pre>{output}</pre>
          </div>
        )}
      </section>
    );
  }
  if (page === "Performance Analytics")
    return (
      <>
        <p className="intro">
          Illustrative archive volume and verdict mix. Model accuracy and
          latency are not measured in offline mode.
        </p>
        <Charts extra={cases.filter((c) => c.local).length} />
        <section className="panel">
          <h2>
            <BookOpen />
            Current research session
          </h2>
          {[
            ["Case files", cases.length],
            [
              "Cases with references",
              cases.filter((c) => c.source != null).length,
            ],
            [
              "Awaiting evidence",
              cases.filter((c) => c.status === "Unverified").length,
            ],
          ].map(([k, v]) => (
            <div className="statline" key={k}>
              {k}
              <b>{v}</b>
            </div>
          ))}
        </section>
      </>
    );
  return (
    <section className="panel">
      <h2>Workspace preferences</h2>
      <div className="statline">
        Appearance
        <button className="secondary" onClick={theme}>
          {light ? "Switch to dark" : "Switch to light"}
        </button>
      </div>
      <div className="statline">
        Research mode<b>Offline · no paid APIs</b>
      </div>
      <div className="statline">
        Session storage<b>In memory / export reports to keep a copy</b>
      </div>
      <p>
        BE-NAQAAB · बे-नक़ाब
        <br />
        Har daave ke peeche ki haqeeqat.
      </p>
    </section>
  );
}
