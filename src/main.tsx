import React, {
  useEffect,
  useState,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  LayoutGrid,
  Maximize,
  Minimize,
  NotebookText,
  X,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Check,
  CheckCheck,
  LockKeyhole,
  Database,
  Smartphone,
  Monitor,
  PanelsTopLeft,
  RadioTower,
  Layers3,
  Drone,
  MapPin,
  Map as MapIcon,
  SquareStack,
  ShieldCheck,
  FileCheck2,
  HardHat,
  Camera,
  Cloud,
  Focus,
  Search,
  FileText,
  Flame,
  AudioLines,
  Waypoints,
  UserRoundCog,
  House,
  ChartNoAxesCombined,
  Images,
  Eye,
  Info,
} from "lucide-react";
import L from "leaflet";
import data from "./data.json";
import blocks from "./blocks.json";
const {
  apps,
  companies,
  chapters,
  titles,
  notes,
  models,
  tracks,
  layers,
  workflow,
} = data;
const media: Record<string, string> = (window as any).media;
const pictures = ["app", "dashboard", "client", "map"].map((folder) =>
  Object.keys(media)
    .filter((f) => f.startsWith(folder + "/"))
    .sort()
    .map((f) => media[f]),
);
const fmt = (i: number) => String(i).padStart(2, "0");
const theme = (col: string) => ({ "--accent": col }) as CSSProperties;
const iconSet = [Smartphone, Monitor, PanelsTopLeft],
  layerIcons = [HardHat, Layers3, Drone];
function Logo({ size = 42 }: { size?: number }) {
  return (
    <span
      className="logo"
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
    >
      <img alt="" src={media["logo.png"]} />
    </span>
  );
}
function Tool({
  label,
  onClick,
  children,
  active = false,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={"tool " + (active ? "selected" : "")}
    >
      {children}
    </button>
  );
}
function Seg({
  items,
  value,
  onChange,
}: {
  items: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <div className="segments">
      {items.map((item, i) => (
        <button
          key={item}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
function Title({ i, children }: { i: number; children?: ReactNode }) {
  return (
    <div className="title flex items-center justify-between">
      <h1>{titles[i]}</h1>
      {children}
    </div>
  );
}
function Pop({
  close,
  children,
  label,
}: {
  close: () => void;
  children: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    return () => ref.current?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <motion.div
        className="pop"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute right-5 top-5 z-10">
          <Tool label="Close" onClick={close}>
            <X />
          </Tool>
        </div>
        {children}
      </motion.div>
    </dialog>
  );
}
function Flow({
  d,
  color = "#ff6633",
  delay = 0,
}: {
  d: string;
  color?: string;
  delay?: number;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity=".36"
        strokeWidth="1.6"
      />
      <path
        className="pulsepath"
        d={d}
        pathLength={100}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="8 92"
        style={{ animationDelay: delay + "s" }}
      />
    </>
  );
}
function Hero({ end = false }: { end?: boolean }) {
  const manual = useRef(false),
    reduced = useReducedMotion(),
    [wide, setWide] = useState(!!reduced);
  useEffect(() => {
    if (!end && !reduced && !wide && !manual.current) {
      const id = setTimeout(() => setWide(true), 4400);
      return () => clearTimeout(id);
    }
  }, [wide]);
  return (
    <div className={"hero " + (end ? "end" : "")}>
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: wide || end ? 1 : 1.17 }}
        transition={{ duration: 3.2, ease: [0.22, 0.61, 0.36, 1] }}
        style={{ transformOrigin: "73% 45%" }}
      >
        <img
          className="absolute inset-0 w-full h-full"
          src={media["aerial.png"]}
          alt="Solar arrays at sunset"
        />
        {!end && (
          <>
            <svg viewBox="0 0 1600 900" className="absolute inset-0">
              <motion.path
                initial={{ pathLength: 0, fillOpacity: 0 }}
                animate={{ pathLength: 1, fillOpacity: 0.05 }}
                transition={{ duration: reduced ? 0 : 2 }}
                d="M 805,252 L 1305,186 1598,208 1598,573 1248,645 808,331 765,294 Z"
                fill="#69adff"
                stroke="#74baff"
                strokeWidth="1.8"
              />
              <path
                d="M 805 252 L1248 645 M808 331L1400 214"
                opacity=".48"
                stroke="#74baff"
                fill="none"
                strokeWidth="1.2"
              />
              <path
                d="M980 269 L1330 216 1496 258 1109 322 1191 370 1542 309 1570 371 1281 422 1370 480 1560 447"
                fill="none"
                stroke="#62ffe0"
                strokeWidth="2"
                strokeDasharray="7 7"
                opacity=".85"
                className="surveyline"
              />
              {[
                [805, 252],
                [1305, 186],
                [1248, 645],
                [808, 331],
                [765, 294],
              ].map(([x, y]) => (
                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill="white"
                  stroke="#66adff"
                  key={x}
                />
              ))}
              {wide && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.6, duration: 1.4 }}
                >
                  <Flow d="M1215 420 Q980 76 797 170" color="#ff9963" />
                  <Flow
                    d="M1215 420 Q1430 220 1456 510"
                    color="#ff9963"
                    delay={-0.9}
                  />
                  <Flow
                    d="M1215 420 Q989 280 964 559"
                    color="#ff9963"
                    delay={-0.5}
                  />
                </motion.g>
              )}
            </svg>
            <div className="crew" style={{ left: 1028, top: 317 }}>
              <HardHat size={19} />
            </div>
            <div className="crew" style={{ left: 1378, top: 553 }}>
              <HardHat size={19} />
            </div>
            <motion.div
              className="crew drone"
              animate={
                reduced
                  ? {}
                  : { x: [0, 166, -221, -139, 212], y: [0, 42, 106, 154, 93] }
              }
              transition={{
                duration: 18,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
            >
              <Drone size={24} />
            </motion.div>
            {wide && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduced ? 0 : 0.8, duration: 1 }}
              >
                {[
                  ["Tupelo", 797, 170],
                  ["Sunridge", 1456, 510],
                  ["Talladega", 964, 559],
                ].map(([name, x, y]) => (
                  <span
                    key={name}
                    className="sitePin"
                    style={{ left: x, top: y }}
                  >
                    <i />
                    {name}
                  </span>
                ))}
                <div className="core">
                  <Logo size={68} />
                </div>
              </motion.div>
            )}
          </>
        )}
      </motion.div>
      <div className="shade" />
      {!end && (
        <>
          <div className="heroText">
            <div className="eyebrow">
              <b />
              Shashank <span>/</span> Developer
            </div>
            <h1>
              Utility Vision <br />
              as a <em>SaaS</em> Platform
            </h1>
            <p>
              A shared platform for utility companies to manage field
              operations, understand their assets, and anticipate maintenance
              needs.
            </p>
            <div className="flex gap-8 mt-12">
              {layers.map((l, i) => {
                const I = layerIcons[i];
                return (
                  <motion.div
                    key={l.name}
                    className="flex items-center gap-3 capability"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduced ? 0 : 0.35 + i * 0.22 }}
                  >
                    <I color={l.color} size={24} />
                    {l.name}
                  </motion.div>
                );
              })}
            </div>
          </div>
          <button
            className="network"
            onClick={() => {
              manual.current = true;
              setWide(!wide);
            }}
          >
            <Waypoints size={18} />
            {wide ? "View single site" : "Connect sites"}
          </button>
        </>
      )}
    </div>
  );
}
const mapShots = [
  "Site overview",
  "Layers and basemaps",
  "Mowing progress",
  "Asset search",
  "Block details",
  "Map settings",
];
function Gallery({
  group,
  start,
  close,
}: {
  group: number;
  start: number;
  close: () => void;
}) {
  const [index, set] = useState(start),
    names = group === 3 ? mapShots : apps[group].screens;
  const move = (n: number) => set((x) => (x + n + 6) % 6);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <Pop close={close} label="Product screenshots">
      <div className="gallery">
        <h3>{group === 3 ? "Tupelo map prototype" : apps[group].name}</h3>
        <div className="flex items-center justify-center gap-8">
          <Tool label="Previous screen" onClick={() => move(-1)}>
            <ChevronLeft />
          </Tool>
          <img src={pictures[group][index]} alt={names[index]} />
          <Tool label="Next screen" onClick={() => move(1)}>
            <ChevronRight />
          </Tool>
        </div>
        <div className="flex gap-3 justify-center">
          {names.map((n, i) => (
            <button
              key={n}
              className={i === index ? "active" : ""}
              onClick={() => set(i)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </Pop>
  );
}
function Product() {
  const [app, setApp] = useState(0),
    [screen, setScreen] = useState(-1),
    [details, setDetails] = useState(false);
  return (
    <div className="page built">
      <Title i={1} />
      <p className="subtitle">
        Utility Vision already connects field crews, management and clients
        through a shared operational system.
      </p>
      <div className="ecosystem">
        <svg viewBox="0 0 1456 475" className="absolute inset-0">
          <Flow d="M362 128H410 Q440 128 440 158 V217 Q440 238 468 238 H505" />
          <Flow d="M505 238 H362" color="#61a5ff" delay={-0.5} />
          <Flow
            d="M505 238 H470 Q440 238 440 270 V322 Q440 348 411 348 H362"
            color="#50dfc1"
            delay={-1.3}
          />
          <Flow d="M560 238H880" color={layers[app].color} />
        </svg>
        <div className="appList">
          {apps.map((a, i) => {
            const I = iconSet[i];
            return (
              <button
                key={a.name}
                aria-pressed={app === i}
                style={theme(layers[i].color)}
                onClick={() => setApp(i)}
              >
                <I size={28} />
                <span>
                  {a.name}
                  <small>{a.sub}</small>
                </span>
                <ChevronRight />
              </button>
            );
          })}
        </div>
        <button className="db" onClick={() => setDetails(true)}>
          <Database size={34} />
          <span>UV Database</span>
        </button>
        <motion.div
          key={app}
          className={"productView " + (app === 0 ? "mobile" : "desktop")}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {(app === 0 ? [3, 5, 0] : [0]).map((s, i) => (
            <button
              key={s}
              aria-label={"Open " + apps[app].screens[s]}
              className={"shot shot" + i}
              onClick={() => setScreen(s)}
            >
              <img src={pictures[app][s]} alt={apps[app].screens[s]} />
            </button>
          ))}
        </motion.div>
        <div className="shotbar">
          <button onClick={() => setDetails(true)} className="textLink">
            <Info />
            Capabilities
          </button>
          <button onClick={() => setScreen(0)} className="textLink">
            <Images />
            Explore 6 screens <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
      <div className="stats">
        {[
          ["3", "connected applications"],
          ["30", "database tables"],
          ["317", "database columns"],
          ["", "Shared cloud infrastructure"],
        ].map(([n, t]) => (
          <div key={t}>
            {n ? <strong>{n}</strong> : <Cloud size={35} color="#ff6633" />}
            {t}
          </div>
        ))}
      </div>
      {screen !== -1 && (
        <Gallery group={app} start={screen} close={() => setScreen(-1)} />
      )}
      {details && (
        <Pop label="Product capabilities" close={() => setDetails(false)}>
          <div className="detail">
            <span className="kicker">Shared cloud infrastructure</span>
            <h2>{apps[app].name}</h2>
            <p>
              A crew syncs a field log to the shared database. Managers review
              the work and clients see site updates.
            </p>
            <List rows={apps[app].features} />
          </div>
        </Pop>
      )}
    </div>
  );
}
function List({ rows }: { rows: string[] }) {
  return (
    <ul>
      {rows.map((t) => (
        <li key={t}>
          <Check size={18} />
          {t}
        </li>
      ))}
    </ul>
  );
}
function Architecture({ futureStart }: { futureStart: boolean }) {
  const reduced = useReducedMotion();
  const [future, setFuture] = useState(futureStart),
    [added, add] = useState(false),
    [company, setCompany] = useState(0),
    [admin, setAdmin] = useState(false);
  const count = future ? (added ? 4 : 3) : 1,
    c = companies[company],
    gap = 1340 / count,
    positions = companies
      .slice(0, count)
      .map((_, i) => 728 + gap * (i - (count - 1) / 2));
  return (
    <div className="page arch">
      <Title i={2}>
        <Seg
          items={["Today", "Future SaaS"]}
          value={+future}
          onChange={(i) => {
            setFuture(!!i);
            setCompany(0);
            add(false);
          }}
        />
      </Title>
      <p className="subtitle">
        {future
          ? "One product to maintain. Each company controls its own people, data and brand."
          : "Today, Wick’d is the only company. Its teams, projects and clients share one workspace."}
      </p>
      <div className="tree">
        <svg className="absolute inset-0" viewBox="0 0 1456 385">
          {positions.map((x, i) => (
            <Flow
              key={x}
              d={
                "M728 79 V104 Q728 122 " +
                (728 + Math.sign(x - 728) * 22) +
                " 122 H" +
                (x - Math.sign(x - 728) * 22) +
                " Q" +
                x +
                " 122 " +
                x +
                " 144 V192"
              }
              color={companies[i].color}
              delay={-i * 0.55}
            />
          ))}
        </svg>
        <button
          className="rootNode"
          onClick={() => (future ? setAdmin(true) : setFuture(true))}
        >
          <Logo size={44} />
          <span>
            Utility Vision
            <small>{future ? "Super Admin" : "Shared software"}</small>
          </span>
          {future ? <ArrowUpRight /> : <ChevronRight />}
        </button>
        {future && (
          <button
            className="outline onboard"
            onClick={() => {
              add(!added);
              setCompany(added ? 0 : 3);
            }}
          >
            {added ? <RotateCcw /> : <Plus />}
            {added ? "Reset simulation" : "Onboard a company"}
          </button>
        )}
        <AnimatePresence>
          {positions.map((x, i) => {
            let a = companies[i];
            return (
              <motion.button
                key={i}
                className={"company " + (company === i ? "chosen" : "")}
                style={{ ...theme(a.color), width: count === 4 ? 307 : 380 }}
                animate={{ left: x, opacity: 1, y: 0 }}
                initial={{ left: i === 0 ? 728 : x, y: -16, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => (future ? setCompany(i) : setFuture(true))}
              >
                <div className="flex items-center gap-3">
                  <span className="brandicon">
                    {i === 0 ? "W" : i === 1 ? "C2" : i === 2 ? "C3" : "C4"}
                  </span>
                  <strong>{a.name}</strong>
                  <LockKeyhole size={18} className="ml-auto" />
                </div>
                <div className="companyRole">
                  {future ? "Company Admin" : "Wick’d workspace"}
                </div>
                <div className="resources">
                  <span>Employees</span>
                  <span>Projects</span>
                  <span>Clients</span>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
      {future ? (
        <motion.div
          className="tenantBox"
          key={company}
          style={theme(c.color)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <span className="dot" />
            <strong>{c.name}</strong>
            <span className="kicker">
              {company === 3
                ? "New workspace · simulation"
                : "Workspace preview · illustrative data"}
            </span>
          </div>
          <div className="flex justify-between mt-6">
            {["Project", "Customer", "Access", "Configuration"].map((t, i) => (
              <div key={t}>
                <small>{t}</small>
                {[c.project, c.client, c.access, c.settings][i]}
              </div>
            ))}
          </div>
        </motion.div>
      ) : (
        <div className="archPrompt">
          <p>How do we serve our second, tenth and hundredth company?</p>
          <button className="primary" onClick={() => setFuture(true)}>
            Show the SaaS architecture <ArrowRight />
          </button>
        </div>
      )}
      {admin && (
        <Pop label="Super Admin" close={() => setAdmin(false)}>
          <div className="detail">
            <span className="kicker">Proposed platform controls</span>
            <h2>Utility Vision Super Admin</h2>
            <List rows={data.admin} />
            <p>
              Company admins manage their teams. Platform support would need
              authorized access to investigate a customer issue.
            </p>
          </div>
        </Pop>
      )}
    </div>
  );
}
const serviceIcons = [House, MapIcon, Drone, Flame, AudioLines];
function ServiceDemo() {
  const [service, select] = useState(0),
    [report, show] = useState(false);
  const m = models[service],
    I = serviceIcons[service];
  return (
    <div className="services">
      <div>
        <div className="kicker">Company admin · client access</div>
        <h2>Choose a service</h2>
        {models.map((a, i) => {
          const Icon = serviceIcons[i];
          return (
            <button
              className="serviceItem"
              key={i}
              aria-pressed={service === i}
              onClick={() => select(i)}
            >
              <Icon />
              {a.name}
              <span>{i === service && <Check size={16} />}</span>
            </button>
          );
        })}
        <p className="serviceDescription">{m.features}</p>
      </div>
      <div className="mock">
        <div className="mockHead">
          <Logo size={30} />
          Client Portal <span className="ml-auto">Simulated preview</span>
        </div>
        <div className="mockBody">
          <aside>
            {[
              "Overview",
              "Map",
              "Health",
              "Photos",
              "Reports",
              ...(service ? [m.name] : []),
            ].map((a, i) => {
              const A = [House, MapIcon, ShieldCheck, Camera, FileText, I][i];
              return (
                <div
                  key={i}
                  className={
                    (!service && i === 0) || (service && i === 5)
                      ? "highlight"
                      : ""
                  }
                >
                  <A size={18} />
                  {a}
                </div>
              );
            })}
          </aside>
          <motion.div
            key={service}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            className="preview"
          >
            <div className="flex items-center justify-between">
              <span className="kicker">Tupelo Solar</span>
              <small>
                <CheckCheck size={15} /> Access enabled
              </small>
            </div>
            <h2>{m.title}</h2>
            <div className={"serviceMap layer" + service}>
              <img
                src={media[service ? "tupelo.jpg" : "aerial.png"]}
                alt="Illustrative client site"
              />
              {service > 0 && (
                <svg
                  viewBox="0 0 600 245"
                  className="absolute inset-0 w-full h-full"
                >
                  <defs>
                    <radialGradient id="heat">
                      <stop stopColor="#fff9be" />
                      <stop offset=".22" stopColor="#ffdf49" />
                      <stop offset=".5" stopColor="#ff5023" />
                      <stop offset="1" stopColor="#e50861" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  {service === 1 &&
                    [0, 1, 2].map((i) => (
                      <g key={i}>
                        <rect
                          x="130"
                          y={12 + i * 76}
                          width="320"
                          height="70"
                          stroke="#64baff"
                          strokeWidth={2}
                          fill="#1e90ff44"
                        />
                        <text
                          x={145}
                          y={54 + i * 76}
                          fill="white"
                          fontSize={18}
                        >
                          {
                            ["Block P", "Block J  ·  16 / 32 acres", "Block I"][
                              i
                            ]
                          }
                        </text>
                      </g>
                    ))}
                  {service === 2 && (
                    <>
                      <path
                        d="M120 44 L402 21 453 110 346 159 146 148Z"
                        fill="#49e2c54a"
                        stroke="#49e2c5"
                        strokeWidth="2"
                      />
                      <path
                        d="M75 175L75 38H494V84H124V129H494V180H156"
                        fill="none"
                        stroke="white"
                        strokeDasharray="6 6"
                        strokeWidth="2"
                      />
                    </>
                  )}
                  {service === 3 && (
                    <>
                      {[
                        [224, 94, 65],
                        [284, 123, 37],
                        [430, 50, 40],
                        [103, 181, 23],
                      ].map(([x, y, r]) => (
                        <circle cx={x} cy={y} key={x} r={r} fill="url(#heat)" />
                      ))}
                      <circle
                        cx="224"
                        cy="94"
                        r="34"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                      />
                      <path d="M248 70L275 43H383" stroke="white" fill="none" />
                      <text x="280" y="36" fontSize="14" fill="white">
                        Review area
                      </text>
                    </>
                  )}
                  {service === 4 &&
                    Array.from({ length: 21 }, (_, i) => (
                      <path
                        key={i}
                        d={
                          "M40 " +
                          (70 + i * 6) +
                          "q100 -40 180 -10 t185 -23 t150 0"
                        }
                        stroke="#85e3ff"
                        opacity=".72"
                        fill="none"
                      />
                    ))}
                </svg>
              )}
              <b>
                {
                  [
                    "Site overview",
                    "Progress layer",
                    "Vegetation layer",
                    "Thermal layer",
                    "LiDAR concept",
                  ][service]
                }
              </b>
            </div>
            <button onClick={() => show(true)} className="assessment">
              <FileCheck2 />
              {m.label}
              <ArrowUpRight className="ml-auto" />
            </button>
          </motion.div>
        </div>
      </div>
      {report && (
        <Pop close={() => show(false)} label={m.label}>
          <div className="detail">
            <span className="kicker">
              Illustrative client report · Tupelo Solar
            </span>
            <h2>{m.label}</h2>
            <p>
              {
                [
                  "The client can review approved field photos, maintenance schedules and site observations.",
                  "Block J has 16 of 32 acres complete in the simulated work log. The remaining area is visible on the progress map.",
                  "The example survey highlights possible vegetation encroachment. A supervisor would verify the affected area before assigning work.",
                  "The simulated thermal layer flags an area for review. A qualified inspector would compare it with the visual survey and confirm the cause before recommending maintenance.",
                  "A future report could combine changes in vegetation height with acoustic inspection results to prioritize follow-up visits.",
                ][service]
              }
            </p>
            <div className="muted">
              Concept preview only. No inspection data has been collected for
              this example.
            </div>
          </div>
        </Pop>
      )}
    </div>
  );
}
function Software() {
  const [numbers, set] = useState([25, 10, 100]),
    [mods, change] = useState([true, true, false]);
  return (
    <div className="software">
      <div>
        <span className="kicker">Utility Vision → service providers</span>
        <h2>License one product to many operators.</h2>
        <List
          rows={[
            "Vegetation management contractors",
            "Solar operations and maintenance companies",
            "Utility service providers",
            "Infrastructure inspection companies",
            "Environmental service companies",
          ]}
        />
      </div>
      <div className="config">
        <span className="kicker">Illustrative license settings</span>
        {["Employees", "Project capacity", "Storage"].map((t, i) => (
          <label key={i}>
            {t}
            <strong>
              {numbers[i]}
              {i === 2 ? " GB" : ""}
            </strong>
            <input
              type="range"
              min={1}
              max={[250, 100, 1000][i]}
              value={numbers[i]}
              onChange={(e) =>
                set(numbers.map((v, j) => (j === i ? +e.target.value : v)))
              }
            />
          </label>
        ))}
        <div className="flex gap-3">
          {["Field app", "Dashboard", "Client portal"].map((m, i) => (
            <button
              key={m}
              aria-pressed={mods[i]}
              onClick={() => change(mods.map((x, j) => (j === i ? !x : x)))}
            >
              {mods[i] ? <Check /> : <Plus />}
              {m}
            </button>
          ))}
        </div>
        <p>
          {mods.filter(Boolean).length} of 3 modules enabled in this example.
        </p>
      </div>
    </div>
  );
}
function Commercial() {
  const [model, set] = useState(0);
  return (
    <div className="page revenue">
      <Title i={3} />
      <div className="flex items-center justify-between mt-7">
        <Seg
          value={model}
          onChange={set}
          items={[
            "01   Software subscriptions",
            "02   Client service subscriptions",
          ]}
        />
        <span className="kicker">Proposed commercial offerings</span>
      </div>
      <motion.div
        key={model}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {model ? <ServiceDemo /> : <Software />}
      </motion.div>
    </div>
  );
}
const coord = (x: number, y: number): L.LatLngTuple => [1411 - y, x];
function Geo({
  layer,
  step,
  focus,
  signal,
}: {
  layer: number;
  step: number;
  focus: number;
  signal: number;
}) {
  const box = useRef<HTMLDivElement>(null),
    mapRef = useRef<L.Map | null>(null);
  const reduced = useReducedMotion(),
    color = layers[layer].color;
  useEffect(() => {
    let map = L.map(box.current!, {
      crs: L.CRS.Simple,
      attributionControl: false,
      zoomControl: false,
      zoomSnap: 0.1,
      zoomDelta: 0.4,
      minZoom: -0.1,
      maxZoom: 1.7,
      scrollWheelZoom: false,
      maxBounds: [
        [0, 0],
        [1411, 2216],
      ],
      maxBoundsViscosity: 1,
      keyboard: false,
      zoomAnimation: !reduced,
    });
    L.imageOverlay(media["tupelo.jpg"], [
      [0, 0],
      [1411, 2216],
    ]).addTo(map);
    map.setView(coord(723, 647), 0.3);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);
  useEffect(() => {
    const map = mapRef.current!,
      b = blocks[focus];
    const z = step >= 0 ? 1.2 : signal > 0 ? 0.95 : 0.3;
    const center = coord(b.x - 180 / 2 ** z, b.y + 12 / 2 ** z);
    if (reduced) map.setView(center, z, { animate: false });
    else map.flyTo(center, z, { duration: 0.72 });
  }, [focus, step >= 0, signal]);
  useEffect(() => {
    const map = mapRef.current!,
      group = L.layerGroup().addTo(map);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 2216 1411");
    svg.innerHTML =
      '<defs><pattern id="hatch" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(35)"><rect width="8" height="8" fill="' +
      color +
      '" opacity=".22"/><path d="M1 0V8" stroke="' +
      color +
      '" stroke-width="2" opacity=".58"/></pattern></defs>' +
      blocks
        .map(
          (b, i) =>
            '<path d="' +
            b.path +
            '" stroke="' +
            color +
            '" stroke-opacity="' +
            (focus === i ? 1 : 0.66) +
            '" stroke-width="' +
            (focus === i ? 2 : 1) +
            '" fill="' +
            (focus === i ? "url(#hatch)" : color) +
            '" fill-opacity="' +
            (focus === i ? 0.95 : 0.09) +
            '"/>',
        )
        .join("") +
      (focus === 9 && layer !== 2
        ? '<rect x="652" y="612" width="' +
          (step >= 4 ? 174 : 130.5) +
          '" height="85" fill="' +
          color +
          '" opacity=".4"/>'
        : "") +
      (layer === 2 && focus === 9
        ? '<path d="M664 556H978V596H664V637H978V677H664V718H978V758H664" fill="none" stroke="#96fff1" stroke-width="1.6" stroke-dasharray="6 5" class="surveyline"/><ellipse cx="909" cy="658" rx="46" ry="28" fill="#ff98337a" stroke="#ffaf65" stroke-dasharray="3 2"/>'
        : "");
    L.svgOverlay(svg, [
      [0, 0],
      [1411, 2216],
    ]).addTo(group);
    const label = (x: number, y: number, html: string, cls: string) =>
      L.marker(coord(x, y), {
        icon: L.divIcon({ html, className: cls, iconSize: [0, 0] }),
        interactive: false,
        keyboard: false,
      }).addTo(group);
    blocks.forEach((b, i) => {
      if (i !== focus && ![11, 14].includes(i))
        label(b.x, b.y, "<span>" + b.name + "</span>", "blockLabel");
    });
    const b = blocks[focus];
    label(
      b.x,
      b.y,
      '<div style="--accent:' +
        color +
        '"><i></i><b>Block ' +
        b.name +
        "</b><small>" +
        (step < 0 ? b.acres + " acres" : workflow[step][2]) +
        "</small></div>",
      "blockMarker",
    );
    if (layer === 0 && focus === 9)
      label(
        944,
        664,
        "<span>" +
          (step === 3 ? "+4 ac" : step === 5 ? "Signed report" : "Field log") +
          "</span>",
        "mapCrew",
      );
    if (layer === 2 && focus === 9)
      label(915, 644, "<span>Survey</span>", "mapCrew");
    return () => {
      group.remove();
    };
  }, [layer, focus, step]);
  return (
    <>
      <div className="geo" ref={box} />
      <div className="zoom">
        <Tool label="Zoom in" onClick={() => mapRef.current?.zoomIn()}>
          <Plus />
        </Tool>
        <Tool label="Zoom out" onClick={() => mapRef.current?.zoomOut()}>
          <Minus />
        </Tool>
        <Tool
          label="Recenter map"
          onClick={() => mapRef.current?.setView(coord(723, 647), 0.3)}
        >
          <Focus />
        </Tool>
      </div>
    </>
  );
}
function Intelligence() {
  const [layer, setLayer] = useState(1),
    [step, setStep] = useState(-1),
    [playing, play] = useState(false),
    [focus, setFocus] = useState(9),
    [signal, tick] = useState(0),
    [gallery, show] = useState(false);
  const phase = layers[layer];
  function jump(i: number) {
    setFocus(9);
    setStep(i);
    if (i >= 0) setLayer(Number(workflow[i][3]));
    if (i < 0 || i === 6) play(false);
  }
  useEffect(() => {
    if (playing && !gallery) {
      const id = setTimeout(() => jump(step + 1), 3800);
      return () => clearTimeout(id);
    }
  }, [step, playing, gallery]);
  function toggle() {
    if (step < 0 || step === 6) {
      jump(0);
      play(true);
    } else play(!playing);
  }
  return (
    <div className="intelligence" style={theme(phase.color)}>
      <Geo layer={layer} step={step} focus={focus} signal={signal} />
      <div className="vignette" />
      {step >= 0 && (
        <motion.div
          className="signalCard"
          key={step}
          initial={{ opacity: 0, y: -9 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {React.createElement(
            [
              Drone,
              UserRoundCog,
              MapPin,
              HardHat,
              ChartNoAxesCombined,
              FileCheck2,
              Eye,
            ][step],
            { size: 26 },
          )}
          <span>
            {
              [
                "Aerial survey",
                "Supervisor review",
                "Field app",
                "Daily log",
                "Block coverage",
                "Signed report",
                "Client portal",
              ][step]
            }
            <b>
              {
                [
                  "Vegetation alert",
                  "Work assigned",
                  "Block J located",
                  "4 acres mowed",
                  "12 → 16 acres",
                  "Evidence approved",
                  "Report published",
                ][step]
              }
            </b>
          </span>
        </motion.div>
      )}
      <div className="mapIntro">
        <h1>
          Connecting fieldwork, <br />
          maps and aerial <br />
          intelligence
        </h1>
        <div className="layers">
          {layers.map((l, i) => {
            const I = layerIcons[i];
            return (
              <button
                key={l.name}
                style={theme(l.color)}
                aria-pressed={layer === i}
                onClick={() => {
                  setLayer(i);
                  jump(-1);
                  setFocus(9);
                  tick(0);
                }}
              >
                <I />
                {l.name}
                <small>{l.status}</small>
              </button>
            );
          })}
        </div>
        <p>{phase.details}</p>
        <button className="textLink" onClick={() => show(true)}>
          <Smartphone />
          View original map prototype
          <ArrowUpRight />
        </button>
      </div>
      <div className="mapLocation">
        <MapPin />
        Tupelo Solar Site <span>/</span>
        <label>
          <Search size={18} />
          <select
            aria-label="Find site block"
            value={focus}
            onChange={(e) => {
              jump(-1);
              setFocus(+e.target.value);
              e.target.blur();
              tick((i) => i + 1);
            }}
          >
            {blocks.map((b, i) => (
              <option key={i} value={i}>
                Block {b.name}
              </option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      <div className="workflow">
        <button
          className="play"
          aria-label={playing ? "Pause workflow" : "Play workflow"}
          onClick={toggle}
        >
          {playing ? (
            <Pause />
          ) : step === 6 ? (
            <RotateCcw />
          ) : (
            <Play fill="currentColor" />
          )}
        </button>
        <div className="grow">
          <div className="kicker">
            Simulated workflow{" "}
            {step >= 0 ? " /  " + fmt(step + 1) + " of 07" : ""}
          </div>
          <div className="workflowTitle" aria-live="polite">
            {step < 0 ? "Play the Block J workflow" : workflow[step][0]}
          </div>
          <div className="muted">
            {step < 0
              ? "Follow a drone finding through to client visibility."
              : workflow[step][1]}
          </div>
        </div>
        <div className="acre">
          <small>Block J</small>
          <b>{step >= 4 ? 16 : 12}</b> / 32 acres
          <div>
            <motion.span animate={{ width: step >= 4 ? "50%" : "37.5%" }} />
          </div>
        </div>
        <div className="flex gap-2">
          <Tool
            label="Previous step"
            disabled={step < 0}
            onClick={() => {
              play(false);
              jump(step - 1);
            }}
          >
            <ChevronLeft />
          </Tool>
          <Tool
            label="Next step"
            disabled={step === 6}
            onClick={() => {
              play(false);
              jump(step + 1);
            }}
          >
            <ChevronRight />
          </Tool>
        </div>
        <div className="timelineDots">
          {workflow.map((w, i) => (
            <button
              aria-label={"Step " + (i + 1) + " " + w[0]}
              title={String(w[0])}
              key={i}
              onClick={() => {
                play(false);
                jump(i);
              }}
              className={step >= i ? "done" : ""}
            />
          ))}
        </div>
      </div>
      <small className="credit">
        Esri World Imagery · Vantor · FDEP · Utility Vision map prototype
      </small>
      {gallery && <Gallery group={3} start={0} close={() => show(false)} />}
    </div>
  );
}
function Roadmap({ finish }: { finish: () => void }) {
  const [track, set] = useState(1),
    t = tracks[track];
  return (
    <div className="page roadmap">
      <Title i={5} />
      <p className="subtitle">
        Company architecture and subscriptions can start together while the
        drone team defines requirements.
      </p>
      <div className="roadGrid">
        <div>
          <div className="roadHeader">
            <span>Proposed workstreams</span>
            <div>
              <span>Q1 2027</span>
              <span>Q2 2027</span>
              <span>Q3 2027</span>
            </div>
          </div>
          {tracks.map((a, i) => (
            <button
              className="track"
              style={theme(a.color)}
              aria-pressed={track === i}
              key={i}
              onClick={() => set(i)}
            >
              <div>
                <small>{a.id}</small>
                {a.name}
              </div>
              <div className="barGrid">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1 + i * 0.14, ease: "easeOut" }}
                  style={{ width: (a.quarters / 3) * 100 + "%" }}
                >
                  {i === 0
                    ? "Continuous"
                    : i === 3
                      ? "Discovery → development"
                      : ""}
                  {i === 0 && <ArrowRight size={18} />}
                </motion.div>
              </div>
            </button>
          ))}
        </div>
        <motion.div
          className="workDetail"
          style={theme(t.color)}
          key={track}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="kicker">{t.id}</div>
          <h3>{t.when}</h3>
          <List rows={t.scope} />
          <small>Depends on</small>
          <p>{t.needs}</p>
          <small>Expected outcome</small>
          <p>{t.outcome}</p>
        </motion.div>
      </div>
      <button className="primary closeRoad" onClick={finish}>
        Leadership decisions <ArrowRight />
      </button>
    </div>
  );
}
function Closing({ go }: { go: (n: number, f?: boolean) => void }) {
  return (
    <>
      <Hero end />
      <div className="closing">
        <h1>Three decisions for leadership</h1>
        <div className="decisions">
          {data.decisions.map(([title, body], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <b>{fmt(i + 1)}</b>
              <h3>{title}</h3>
              <p>{body}</p>
            </motion.div>
          ))}
        </div>
        <div className="statement">
          The software we build for Wick’d today can become the platform that
          serves the utility industry tomorrow<span>.</span>
        </div>
        <div className="flex gap-4">
          <button className="primary" onClick={() => go(1)}>
            Explore Current Product <ArrowUpRight />
          </button>
          <button className="outline" onClick={() => go(2, true)}>
            Explore Future Platform <ArrowUpRight />
          </button>
          <button className="textLink ml-4" onClick={() => go(0)}>
            <RotateCcw /> Restart Presentation
          </button>
        </div>
      </div>
    </>
  );
}
function App() {
  const [slide, setSlide] = useState(0),
    [closing, finish] = useState(false),
    [future, setFuture] = useState(false),
    [overview, setOverview] = useState(false),
    [speaker, setSpeaker] = useState(false),
    [full, fullscreen] = useState(false),
    [scale, zoom] = useState(1),
    [help, setHelp] = useState(false);
  useEffect(() => {
    const size = () => {
      const scale = Math.min(innerWidth / 1600, innerHeight / 900);
      zoom(scale);
      document.documentElement.style.setProperty("--scale", String(scale));
    };
    const fs = () => fullscreen(!!document.fullscreenElement);
    size();
    window.addEventListener("resize", size);
    document.addEventListener("fullscreenchange", fs);
    return () => {
      window.removeEventListener("resize", size);
      document.removeEventListener("fullscreenchange", fs);
    };
  }, []);
  function go(i: number, f = false) {
    setSlide(i);
    setFuture(f);
    finish(false);
    setOverview(false);
    setHelp(false);
    if (i === 0) setSpeaker(false);
  }
  function next() {
    if (slide === 5) finish(true);
    else go(slide + 1);
  }
  function prev() {
    if (closing) finish(false);
    else go(Math.max(0, slide - 1));
  }
  async function fs() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setHelp(true);
    }
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        document.querySelector("dialog[open]")
      )
        return;
      if (
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLInputElement
      ) {
        if (e.key === "Escape") e.target.blur();
        if (
          !/^[nfOoN]$/i.test(e.key) &&
          !["PageDown", "PageUp"].includes(e.key)
        )
          return;
      }
      const k = e.key.toLowerCase();
      if (k === "escape") {
        setSpeaker(false);
        setOverview(false);
        setHelp(false);
        return;
      }
      if (k === "o") {
        setOverview(!overview);
        setHelp(false);
        return;
      }
      if (k === "n") {
        setSpeaker(!speaker);
        setOverview(false);
        return;
      }
      if (k === "f") {
        fs();
        return;
      }
      if (k === "?") {
        setHelp(!help);
        return;
      }
      if (+k > 0 && +k <= 6) {
        go(+k - 1);
        return;
      }
      if (overview || help) return;
      if (k === "home") go(0);
      if (k === "end") go(5);
      if (k === " " && e.target instanceof HTMLButtonElement) return;
      if (["arrowright", "pagedown", " "].includes(k)) {
        e.preventDefault();
        next();
      }
      if (["arrowleft", "pageup"].includes(k)) {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  return (
    <MotionConfig reducedMotion="user">
      <main
        style={{ transform: "translate(-50%,-50%) scale(" + scale + ")" }}
        onClickCapture={(e) => {
          if (e.detail > 0) (e.target as Element).closest("button")?.blur();
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={slide + ":" + closing + ":" + future}
            aria-label={titles[slide]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {
              [
                <Hero />,
                <Product />,
                <Architecture futureStart={future} />,
                <Commercial />,
                <Intelligence />,
                closing ? (
                  <Closing go={go} />
                ) : (
                  <Roadmap finish={() => finish(true)} />
                ),
              ][slide]
            }
          </motion.section>
        </AnimatePresence>
        <header>
          <button className="wordmark" onClick={() => go(0)}>
            <Logo />
            Utility Vision
          </button>
          <div className="chapter" aria-live="polite">
            {closing ? "Leadership decisions" : chapters[slide]}
          </div>
          <div className="ml-auto flex gap-2">
            <Tool
              label="Slide overview (O)"
              onClick={() => setOverview(!overview)}
              active={overview}
            >
              <LayoutGrid />
            </Tool>
            <Tool
              label="Presenter notes (N)"
              active={speaker}
              onClick={() => setSpeaker(!speaker)}
            >
              <NotebookText />
            </Tool>
            <Tool label="Fullscreen (F)" onClick={fs}>
              {full ? <Minimize /> : <Maximize />}
            </Tool>
          </div>
        </header>
        <footer>
          <div className="counter">
            {fmt(slide + 1)} <span>/ 06</span>
          </div>
          <div className="pagination">
            {titles.map((t, i) => (
              <button
                key={i}
                title={t}
                aria-label={t}
                aria-current={slide === i ? "step" : undefined}
                onClick={() => go(i)}
                className={i <= slide ? "passed" : ""}
              />
            ))}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Tool label="Keyboard shortcuts (?)" onClick={() => setHelp(true)}>
              <span className="help">?</span>
            </Tool>
            <Tool label="Previous" onClick={prev} disabled={slide === 0}>
              <ArrowLeft />
            </Tool>
            <Tool
              label={
                closing
                  ? "Restart"
                  : slide === 5
                    ? "Leadership decisions"
                    : "Next"
              }
              onClick={closing ? () => go(0) : next}
            >
              {closing ? <RotateCcw /> : <ArrowRight />}
            </Tool>
          </div>
        </footer>
        {speaker && (
          <aside className="notes">
            <div className="flex items-center justify-between">
              <span className="kicker">
                Presenter notes · {fmt(slide + 1)} / 06
              </span>
              <Tool label="Hide notes" onClick={() => setSpeaker(false)}>
                <X />
              </Tool>
            </div>
            <h3>{titles[slide]}</h3>
            <p>{notes[slide]}</p>
            <small>
              ≈ {Math.round(notes[slide].split(" ").length / 2.15)} seconds · N
              to hide
            </small>
          </aside>
        )}
        {overview && (
          <div className="overview">
            <div className="flex items-center justify-between">
              <h2>Slide overview</h2>
              <Tool label="Close overview" onClick={() => setOverview(false)}>
                <X />
              </Tool>
            </div>
            {titles.map((t, i) => {
              const I = [
                RadioTower,
                Smartphone,
                Waypoints,
                SquareStack,
                MapIcon,
                ChartNoAxesCombined,
              ][i];
              return (
                <button
                  key={i}
                  className={slide === i ? "current" : ""}
                  onClick={() => go(i)}
                >
                  <small>{fmt(i + 1)}</small>
                  <I />
                  <span>{t}</span>
                  <ArrowUpRight className="ml-auto" />
                </button>
              );
            })}
          </div>
        )}
        {help && (
          <Pop label="Keyboard shortcuts" close={() => setHelp(false)}>
            <div className="detail">
              <h2>Keyboard shortcuts</h2>
              {[
                ["←   →", "Previous / next build"],
                ["1 – 6", "Jump to a slide"],
                ["N", "Presenter notes"],
                ["O", "Slide overview"],
                ["F", "Fullscreen"],
                ["Esc", "Dismiss panel"],
                ["?", "Keyboard shortcuts"],
              ].map(([a, b]) => (
                <div key={a} className="shortcut">
                  <kbd>{a}</kbd>
                  {b}
                </div>
              ))}
            </div>
          </Pop>
        )}
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
