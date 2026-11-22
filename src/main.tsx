import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  SquarePen,
  History,
  Layers,
  Globe2,
  GitBranch,
  Network,
  FlaskConical,
  ChartColumn,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronRight,
  Command,
  CalendarDays,
  Wifi,
  ArrowUpRight,
  X,
  Menu,
  ScanLine,
  ChevronDown,
  RadioTower,
} from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "../app/globals.css";
import "./style.css";
import { Brand, Emblem } from "./Brand";
import Dashboard from "./Dashboard";
import { Studio, Report } from "./Studio";
import { Research } from "./Research";
import { Case, initialCases } from "./data";
const groups = [
  {
    name: "Overview",
    items: [
      ["Command Center", LayoutDashboard],
      ["New Investigation", SquarePen],
      ["Investigation History", History],
    ],
  },
  {
    name: "Intelligence",
    items: [
      ["Evidence Center", Layers],
      ["Source Intelligence", Globe2],
      ["Truth Timeline", GitBranch],
      ["Investigation Network", Network],
    ],
  },
  {
    name: "Laboratory",
    items: [
      ["Prompt Laboratory", FlaskConical],
      ["Performance Analytics", ChartColumn],
    ],
  },
  { name: "System", items: [["Settings", Settings]] },
] as const;
const names = groups.flatMap((g) => g.items.map((x) => x[0] as string));
function route() {
  const p = decodeURIComponent(location.hash.slice(1));
  return names.includes(p) ? p : "Command Center";
}
function App() {
  const [page, setPage] = useState(route),
    [collapsed, collapse] = useState(false),
    [mobile, showMobile] = useState(false),
    [light, setLight] = useState(false),
    [modal, dialog] = useState(""),
    [query, setQ] = useState(""),
    [seed, setSeed] = useState(""),
    [cases, setCases] = useState<Case[]>(initialCases),
    [current, select] = useState<Case>(initialCases[0]),
    [read, mark] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const go = (s: string) => {
    setPage(s);
    location.hash = encodeURIComponent(s);
    showMobile(false);
    dialog("");
    window.scrollTo(0, 0);
  };
  const pick = (c: Case) => {
    select(c);
    go("Case Report");
  };
  const search = () => {
    setQ("");
    dialog("Search");
  };
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        search();
      }
    }
    function hash() {
      const p = decodeURIComponent(location.hash.slice(1));
      setPage(p === "Case Report" ? p : route());
      showMobile(false);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("hashchange", hash);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  useEffect(() => {
    if (modal) ref.current?.showModal();
    else ref.current?.close();
  }, [modal]);
  const theme = () => setLight(!light);
  const group =
    groups.find((g) => g.items.some(([n]) => n === page))?.name ||
    "Investigation";
  return (
    <div
      className={
        "shell " + (collapsed ? "collapsed " : "") + (light ? "light" : "dark")
      }
    >
      <aside className={"sidebar " + (mobile ? "opened" : "")}>
        <button
          className="brand"
          aria-label="Reveal BE-NAQAAB identity"
          onClick={() => dialog("Identity")}
        >
          <Brand />
        </button>
        <div className="navscroll">
          {groups.map((g) => (
            <div className="navgroup" key={g.name}>
              <h3>{g.name}</h3>
              {g.items.map(([n, I]) => (
                <button
                  title={n}
                  aria-current={page === n ? "page" : undefined}
                  className={"navitem " + (page === n ? "active" : "")}
                  key={n}
                  onClick={() => go(n)}
                >
                  <I />
                  <span>{n}</span>
                  {page === n && <i />}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="sidebottom">
          <div className="systemhealth">
            <span className="statusdot" />
            <span>System operational</span>
            <Wifi size={14} />
          </div>
          <button
            className="collapse"
            onClick={() => {
              collapse(!collapsed);
              showMobile(false);
            }}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            <span>Collapse sidebar</span>
          </button>
        </div>
      </aside>
      {mobile && (
        <button
          aria-label="Close navigation"
          className="scrim"
          onClick={() => showMobile(false)}
        />
      )}
      <div className="body">
        <header className="top">
          <button
            className="icon mobilemenu"
            aria-label="Open navigation"
            onClick={() => showMobile(true)}
          >
            <Menu />
          </button>
          <div className="crumb">
            <LayoutDashboard size={14} />
            <span>Workspace</span>
            <ChevronRight size={12} />
            <b>{page}</b>
          </div>
          <div className="tools">
            <button aria-label="Search workspace" className="searchtrigger" onClick={search}>
              <Search size={14} />
              <span>Search workspace...</span>
              <kbd>⌘ K</kbd>
            </button>
            <button className="icon" aria-label="Toggle theme" onClick={theme}>
              {light ? <Moon /> : <Sun />}
            </button>
            <button
              className="icon bell"
              aria-label="Notifications"
              onClick={() => dialog("Notifications")}
            >
              <Bell />
              {!read && <i />}
            </button>
            <span className="toolsep" />
            <button
              className="av"
              aria-label="Analyst profile"
              onClick={() => dialog("Profile")}
            >
              AK
            </button>
          </div>
        </header>
        <main>
          <div className="pagetitle">
            <div>
              <div className="eyebrow muted">
                <span className="sectioncode">
                  {page === "Command Center" ? "01" : "BN"}
                </span>{" "}
                / {group.toUpperCase()}
              </div>
              <h1>{page}</h1>
            </div>
            {page === "Command Center" ? (
              <div className="date">
                <CalendarDays size={14} />
                {new Date().toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
            ) : (
              <button
                className="caseindicator"
                onClick={() => dialog("Active case")}
              >
                <span className="statusdot" />
                {current.id}
                <ChevronDown size={13} />
              </button>
            )}
          </div>
          {page === "Command Center" ? (
            <Dashboard
              cases={cases}
              go={go}
              pick={pick}
              reveal={() => dialog("Identity")}
            />
          ) : page === "New Investigation" ? (
            <Studio
              seed={seed}
              submit={(title, category, context) => {
                const c: Case = {
                  id: "BN-" + (1249 + cases.filter((x) => x.local).length),
                  title,
                  category,
                  context,
                  status: "Unverified",
                  date: new Date().toISOString().slice(0, 10),
                  local: true,
                };
                setCases([c, ...cases]);
                setSeed("");
                pick(c);
              }}
            />
          ) : page === "Case Report" ? (
            <Report c={current} go={go} />
          ) : (
            <Research
              key={page + current.id}
              page={page}
              cases={cases}
              current={current}
              pick={pick}
              light={light}
              theme={theme}
            />
          )}
        </main>
      </div>
      <dialog
        ref={ref}
        onCancel={() => dialog("")}
        onClick={(e) => {
          if (e.target === ref.current) dialog("");
        }}
        aria-label={modal}
      >
        <div className="dialogbody">
          <div className="panelhead">
            <h2>
              {modal === "Identity"
                ? "Identity sequence"
                : modal === "Search"
                  ? "Workspace search"
                  : modal}
            </h2>
            <button
              className="icon"
              aria-label="Close dialog"
              onClick={() => dialog("")}
            >
              <X />
            </button>
          </div>
          {modal === "Identity" && (
            <div className="identity" key={modal}>
              <Emblem />
              <h2>BE-NAQAAB</h2>
              <small>बे-नक़ाब</small>
              <p>No More Masks. No More Misinformation.</p>
            </div>
          )}
          {modal === "Search" && (
            <>
              <input
                autoFocus
                placeholder="Search pages, cases, or enter a claim…"
                aria-label="Search workspace"
                value={query}
                onChange={(e) => setQ(e.target.value)}
              />
              <div className="searchlist">
                {[...names, ...cases.map((c) => c.title)]
                  .filter((n) => n.toLowerCase().includes(query.toLowerCase()))
                  .slice(0, 7)
                  .map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        const c = cases.find((x) => x.title === n);
                        c ? pick(c) : go(n);
                      }}
                    >
                      {n}
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
              </div>
              {query && (
                <button
                  className="primary"
                  onClick={() => {
                    setSeed(query);
                    go("New Investigation");
                  }}
                >
                  <ScanLine size={15} />
                  Investigate this claim
                </button>
              )}
            </>
          )}
          {modal === "Notifications" && (
            <>
              <p>
                {read
                  ? "You’re all caught up."
                  : "Reference archive ready. Four curated case files are available for inspection."}
              </p>
              {!read && (
                <button className="secondary" onClick={() => mark(true)}>
                  Mark as read
                </button>
              )}
            </>
          )}
          {modal === "Profile" && (
            <>
              <div className="eyebrow">ANALYST WORKSPACE</div>
              <h2>Analyst K.</h2>
              <p>Research analyst · Academic edition</p>
              <button className="link" onClick={() => go("Settings")}>
                Workspace settings <ChevronRight size={14} />
              </button>
            </>
          )}
          {modal === "Active case" && (
            <div className="searchlist">
              {cases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    select(c);
                    dialog("");
                  }}
                >
                  {c.id} · {c.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
