import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  ChevronDown,
  CircleHelp,
  Compass,
  Crosshair,
  Files,
  ScanLine,
  ShieldCheck,
  ShieldAlert,
  Orbit,
  Radio,
  TrendingUp,
  Layers3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { Case, color, Verdict } from "./data";
const values = [
  14, 19, 17, 31, 26, 37, 32, 48, 39, 43, 36, 53, 44, 58, 49, 65, 57, 72, 62,
  77, 69, 82, 73, 88, 81, 94, 83, 91,
];
const sums = [1248, 786, 312, 150],
  names = [
    "Total investigations",
    "Verified claims",
    "Misleading claims",
    "Unverified claims",
  ],
  colors = ["#4d9eff", color.Verified, color.Misleading, color.Unverified],
  icons = [Files, ShieldCheck, ShieldAlert, CircleHelp];
export function Metrics({ extra }: { extra: number }) {
  return (
    <section className="metrics">
      {names.map((n, i) => {
        const Icon = icons[i];
        const pts = [17, 15, 18, 13, 14, 11, 14, 8, 11, 6, 9, 3, 6, 2]
          .map((y, j) => `${j * 5},${y + Math.sin(j * (i + 1)) * 3}`)
          .join(" ");
        return (
          <div className="metric" key={n}>
            <div className="metriclabel">
              <Icon size={15} color={colors[i]} />
              {n}
            </div>
            <div className="metricnumber">
              {(sums[i] + (i === 0 || i === 3 ? extra : 0)).toLocaleString()}
              <svg viewBox="0 0 65 27" aria-hidden="true">
                <polygon
                  points={"0,27 " + pts + " 65,27"}
                  fill={colors[i]}
                  opacity=".09"
                />
                <polyline
                  points={pts}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth="1.6"
                />
              </svg>
            </div>
          </div>
        );
      })}
    </section>
  );
}
export function Charts({ extra = 0 }: { extra?: number }) {
  const [range, setRange] = useState("Last 7 days");
  const short = range === "Last 7 days";
  const data = values.map((v, i) => ({
    label: short
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][Math.floor(i / 4)]
      : `Oct ${25 + i <= 31 ? 25 + i : ""}`,
    period: short
      ? `Day ${1 + Math.floor(i / 4)}, interval ${(i % 4) + 1}`
      : `Day ${i + 1}`,
    Investigations: short ? Math.round(v * 0.55 + Math.sin(i * 1.2) * 10) : v,
  }));
  const total = 1248 + extra;
  return (
    <div className="chartgrid">
      <section className="panel activity">
        <div className="panelhead">
          <h2>
            <Activity />
            Investigation activity
          </h2>
          <label className="selectwrap">
            <select
              aria-label="Activity range"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option>Last 7 days</option>
              <option>Last 28 days</option>
            </select>
            <ChevronDown size={12} />
          </label>
        </div>
        <div className="chartlegend">
          <i />
          Investigations
        </div>
        <ChartContainer
          config={{
            Investigations: {
              label: "Investigations",
              color: "var(--chart-1)",
            },
          }}
          className="activitychart"
        >
          <AreaChart
            data={data}
            margin={{ top: 5, right: 5, left: -23, bottom: 0 }}
          >
            <defs>
              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#377ffa" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#377ffa" stopOpacity={0.015} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="var(--line)"
              strokeDasharray="3 4"
            />
            <XAxis
              dataKey="period"
              interval={3}
              tickFormatter={(_, i) =>
                short
                  ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i % 7]
                  : `${i * 4 + 1}`
              }
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "var(--muted)" }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickCount={4}
              tick={{ fontSize: 10, fill: "var(--muted)" }}
            />
            <Tooltip
              contentStyle={{
                background: "var(--panel)",
                border: "1px solid var(--line)",
                borderRadius: 5,
                fontSize: 12,
              }}
            />
            <Area
              dataKey="Investigations"
              type="monotone"
              stroke="#4a95ff"
              strokeWidth={2.5}
              fill="url(#fill)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      </section>
      <section className="panel">
        <div className="panelhead">
          <h2>
            <Orbit />
            Verdict distribution
          </h2>
        </div>
        <div className="distribution">
          <div
            className="donut"
            style={{
              background: `conic-gradient(from -90deg,${color.Verified} 0 ${(786 / total) * 100 - 0.6}%,var(--panel) 0 ${(786 / total) * 100}%,${color.Misleading} 0 ${(1098 / total) * 100 - 0.6}%,var(--panel) 0 ${(1098 / total) * 100}%,${color.Unverified} 0 99.4%,var(--panel) 0)`,
            }}
          >
            <div>
              <strong>{total.toLocaleString()}</strong>
              <small>TOTAL CLAIMS</small>
            </div>
          </div>
          <div className="distkeys">
            {(["Verified", "Misleading", "Unverified"] as Verdict[]).map(
              (v, i) => (
                <div key={v}>
                  <span>
                    <i style={{ background: color[v] }} />
                    {v}
                  </span>
                  <b>
                    {Math.round(
                      ((sums[i + 1] + (i === 2 ? extra : 0)) / total) * 100,
                    )}
                    %
                  </b>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
export function Directory({
  cases,
  onPick,
}: {
  cases: Case[];
  onPick: (c: Case) => void;
}) {
  return (
    <div className="records">
      {cases.map((c) => (
        <button key={c.id} onClick={() => onPick(c)}>
          <div className="recordid">
            {c.id}
            <small>{c.category}</small>
          </div>
          <strong>{c.title}</strong>
          <span className="badge" style={{ color: color[c.status] }}>
            <i />
            {c.status}
          </span>
          <ArrowUpRight size={15} />
        </button>
      ))}
    </div>
  );
}
export default function Dashboard({
  cases,
  go,
  pick,
  reveal,
}: {
  cases: Case[];
  go: (s: string) => void;
  pick: (c: Case) => void;
  reveal: () => void;
}) {
  const extra = cases.filter((c) => c.local).length;
  return (
    <>
      <div className="hero">
        <button
          className="heroart"
          onClick={reveal}
          aria-label="Reveal the BE-NAQAAB identity"
        >
          <img
            src="/mask.png"
            alt="A split metallic mask dissolving into a blue digital scanning mesh"
          />
          <span className="artlabel">
            <Crosshair size={11} /> FIG. 01 / MASK SCAN
          </span>
        </button>
        <div className="herocopy">
          <div className="eyebrow">
            <span className="rule" /> MISINFORMATION INTELLIGENCE
          </div>
          <h1>
            Not Everything You See
            <br />
            <em>Is What It Seems.</em>
          </h1>
          <p>Investigate claims. Trace evidence. Uncover what lies beneath.</p>
          <div className="actions">
            <button className="primary" onClick={() => go("New Investigation")}>
              <ScanLine size={16} />
              Start Investigation
              <ArrowRight size={15} />
            </button>
            <button className="secondary" onClick={() => go("Evidence Center")}>
              <Compass size={16} />
              Explore Intelligence
            </button>
          </div>
        </div>
        <span className="corner c1" />
        <span className="corner c2" />
      </div>
      <div className="sectionlabel">
        <span>
          <Radio size={13} /> INTELLIGENCE PULSE
        </span>
        <small>
          <i /> Reference dataset
        </small>
      </div>
      <Metrics extra={extra} />
      <Charts extra={extra} />
      <section className="panel recent">
        <div className="panelhead">
          <h2>
            <Layers3 />
            Recent investigations
          </h2>
          <button className="link" onClick={() => go("Investigation History")}>
            View history <ArrowRight size={13} />
          </button>
        </div>
        <Directory cases={cases.slice(0, 3)} onPick={pick} />
      </section>
      <div className="chartgrid">
        <section className="panel">
          <h2>
            <TrendingUp />
            Trending claim categories
          </h2>
          {Object.entries(
            cases.reduce<Record<string, number>>(
              (a, c) => ((a[c.category] = (a[c.category] || 0) + 1), a),
              {},
            ),
          )
            .sort((a, b) => b[1] - a[1])
            .map(([k, v]) => (
              <div className="statline" key={k}>
                {k}
                <b>{v} cases</b>
              </div>
            ))}
        </section>
        <section className="panel">
          <h2>
            <ChartNoAxesCombined />
            Latest intelligence
          </h2>
          <p>
            {cases[0].id} · {cases[0].status} case added to the research
            workspace.
          </p>
          <button className="link" onClick={() => pick(cases[0])}>
            Inspect record <ArrowRight size={13} />
          </button>
        </section>
      </div>
      <footer>
        BE-NAQAAB / RESEARCH EDITION{" "}
        <span>Reference archive · Illustrative aggregate activity</span>
      </footer>
    </>
  );
}
