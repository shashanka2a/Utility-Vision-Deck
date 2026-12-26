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
  LayoutGrid,
  Maximize,
  Minimize,
  X,
  Play,
  Pause,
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
  Map as MapIcon,
  SquareStack,
  ShieldCheck,
  FileCheck2,
  HardHat,
  Flame,
  UserRoundCog,
  ChartNoAxesCombined,
} from "lucide-react";
import data from "./data.json";
import blocks from "./blocks.json";

const {
  apps,
  companies,
  chapters,
  titles,
  models,
  tracks,
  layers,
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
const iconSet = [Smartphone, Monitor, PanelsTopLeft];
const layerIcons = [HardHat, Layers3, Drone];
const serviceIcons = [HardHat, MapIcon, Drone, Flame];

const INVERTERS = [
  [735, 290],
  [880, 372],
  [748, 466],
  [922, 542],
  [740, 654],
  [924, 654],
  [770, 748],
  [925, 748],
  [1092, 616],
  [1215, 720],
  [1370, 612],
  [745, 856],
  [918, 862],
  [742, 952],
  [918, 974],
  [748, 1052],
  [916, 1130],
];
const CULVERTS = [
  [646, 260],
  [998, 420],
  [650, 514],
  [1002, 566],
  [648, 614],
  [1003, 697],
  [1045, 656],
  [1300, 659],
  [650, 814],
  [825, 902],
  [1005, 916],
  [654, 1096],
  [822, 1188],
];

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
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={"tool " + (active ? "selected " : "") + className}
    >
      {children}
    </button>
  );
}

function Title({ i, children }: { i: number; children?: ReactNode }) {
  return (
    <div className="title flex items-center justify-between gap-6">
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
  width = 1.6,
}: {
  d: string;
  color?: string;
  delay?: number;
  width?: number;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity=".34"
        strokeWidth={width}
      />
      <path
        className="pulsepath"
        d={d}
        pathLength={100}
        fill="none"
        stroke={color}
        strokeWidth={width + 1.1}
        strokeLinecap="round"
        strokeDasharray="9 91"
        style={{ animationDelay: delay + "s" }}
      />
    </>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const rowSweeps = [
    { d: "M528 372 L985 900", c: "#8cc4ff", dur: "10.8s", delay: "-1.2s", dash: "11 89", w: 1.25 },
    { d: "M595 326 L1195 900", c: "#b8d7ff", dur: "12.6s", delay: "-5.4s", dash: "15 85", w: 1.2 },
    { d: "M668 312 L1360 900", c: "#62f0d5", dur: "13.4s", delay: "-3.1s", dash: "10 90", w: 1.15 },
    { d: "M748 298 L1535 900", c: "#ffd4a3", dur: "9.8s", delay: "-7.2s", dash: "16 84", w: 1.3 },
    { d: "M830 284 L1600 822", c: "#ff9b66", dur: "11.4s", delay: "-2.0s", dash: "13 87", w: 1.35 },
    { d: "M924 268 L1600 690", c: "#8cc4ff", dur: "12.9s", delay: "-8.5s", dash: "11 89", w: 1.2 },
    { d: "M1024 250 L1600 566", c: "#ffe0bd", dur: "8.9s", delay: "-4.3s", dash: "18 82", w: 1.3 },
    { d: "M1132 232 L1600 456", c: "#ff925e", dur: "10.4s", delay: "-6.6s", dash: "14 86", w: 1.25 },
    { d: "M1246 214 L1600 360", c: "#62f0d5", dur: "13.2s", delay: "-9.1s", dash: "10 90", w: 1.15 },
  ];
  const pings = [
    { x: 902, y: 558, c: "#7fc0ff", delay: "0s", dur: "5.2s" },
    { x: 1184, y: 454, c: "#ff9b66", delay: "-1.9s", dur: "4.8s" },
    { x: 1094, y: 716, c: "#62f0d5", delay: "-3.4s", dur: "5.8s" },
    { x: 1368, y: 368, c: "#ffd4a3", delay: "-0.8s", dur: "6.2s" },
  ];
  return (
    <div className="hero">
      <img
        className="absolute inset-0 w-full h-full object-cover"
        src={media["aerial.png"]}
        alt="Solar arrays at sunset"
      />
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="heroTelemetry"
        aria-hidden="true"
      >
        <defs>
          <filter id="heroBlur">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="heroLineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <mask id="heroArrayMask">
            <path
              d="M490 342 L1352 196 L1600 206 L1600 900 L868 900 Z"
              fill="white"
              filter="url(#heroBlur)"
            />
          </mask>
        </defs>
        <g mask="url(#heroArrayMask)">
          {rowSweeps.map((r, i) => (
            <g key={i}>
              <path
                d={r.d}
                fill="none"
                stroke={r.c}
                strokeOpacity=".07"
                strokeWidth={r.w}
              />
              {!reduced && (
                <path
                  className="rowSweepPulse"
                  d={r.d}
                  pathLength={100}
                  fill="none"
                  stroke={r.c}
                  strokeWidth={r.w + 0.35}
                  strokeLinecap="round"
                  strokeDasharray={r.dash}
                  filter="url(#heroLineGlow)"
                  style={{
                    animationDuration: r.dur,
                    animationDelay: r.delay,
                  }}
                />
              )}
            </g>
          ))}
          {pings.map((p, i) => (
            <g key={i} transform={`translate(${p.x},${p.y})`}>
              {!reduced && (
                <circle
                  className="telemetryRing"
                  r="4"
                  fill="none"
                  stroke={p.c}
                  strokeWidth="1.2"
                  style={{
                    animationDuration: p.dur,
                    animationDelay: p.delay,
                  }}
                />
              )}
              <circle
                r="2.6"
                fill={p.c}
                fillOpacity={reduced ? 0.55 : 0.88}
                filter="url(#heroLineGlow)"
              />
            </g>
          ))}
        </g>
      </svg>
      <div className="shade" />
      <div className="heroText">
        <h1>
          Utility Vision <br />
          as a <em>SaaS</em> Platform
        </h1>
        <p>
          One SaaS platform that helps solar companies run field operations,
          understand every site with spatial intelligence, and spot maintenance
          needs early.
        </p>
        <div className="flex gap-8 mt-11">
          {layers.map((l, i) => {
            const I = layerIcons[i];
            return (
              <motion.div
                key={l.name}
                className="flex items-center gap-3 capability"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : 0.3 + i * 0.16 }}
              >
                <I color={l.color} size={22} />
                {l.name}
              </motion.div>
            );
          })}
        </div>
      </div>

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

function Laptop({
  src,
  alt,
  caption,
  className = "",
  onClick,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={"Open " + alt}
      className={"laptopFrame " + className}
      onClick={onClick}
    >
      <div className="laptopLid">
        <span className="laptopCam" aria-hidden="true" />
        <div className="laptopViewport">
          <img src={src} alt={alt} />
        </div>
      </div>
      <div className="laptopBase" aria-hidden="true" />
      {caption && <span className="deviceCaption">{caption}</span>}
    </button>
  );
}

function Product() {
  const [app, setApp] = useState(0),
    [galleryGroup, setGalleryGroup] = useState(-1);
  return (
    <div className="page built">
      <Title i={1} />
      <p className="subtitle">
        Field crews, managers and clients already work together in one shared
        system.
      </p>
      <div className="ecosystem">
        <svg viewBox="0 0 1456 505" className="absolute inset-0">
          <Flow d="M340 142 C378 142, 378 252, 416 252" />
          <Flow d="M340 252 L416 252" color="#5ea8ff" delay={-0.5} />
          <Flow
            d="M340 362 C378 362, 378 252, 416 252"
            color="#48e8cb"
            delay={-1.3}
          />
          <Flow
            d={app === 0 ? "M516 252 L592 252" : "M516 252 L680 252"}
            color={layers[app].color}
          />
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
        <div className="db" aria-hidden="true">
          <Database size={32} />
          <span>UV Database</span>
        </div>
        <motion.div
          key={app}
          className={"productView " + (app === 0 ? "trio" : "desktop")}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {app === 0 ? (
            <>
              <Laptop
                src={pictures[1][0]}
                alt="Management Dashboard activity"
                caption="Management Dashboard"
                className="flankLeft"
                onClick={() => setGalleryGroup(1)}
              />
              <Laptop
                src={pictures[2][0]}
                alt="Client Portal overview"
                caption="Client Portal"
                className="flankRight"
                onClick={() => setGalleryGroup(2)}
              />
              <button
                aria-label="Open Daily field hub"
                className="phoneFrame centerPhone"
                onClick={() => setGalleryGroup(0)}
              >
                <img src={pictures[0][0]} alt="Daily field hub" />
              </button>
            </>
          ) : (
            <Laptop
              src={pictures[app][0]}
              alt={apps[app].screens[0]}
              onClick={() => setGalleryGroup(app)}
            />
          )}
        </motion.div>
      </div>
      {galleryGroup !== -1 && (
        <Gallery
          group={galleryGroup}
          start={0}
          close={() => setGalleryGroup(-1)}
        />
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

function Architecture() {
  const reduced = useReducedMotion();
  const [company, setCompany] = useState(0),
    [admin, setAdmin] = useState(false);
  const gap = 460,
    positions = [728 - gap, 728, 728 + gap];
  const pillars = [
    {
      title: "Shared Codebase",
      desc: "Build once, deliver updates across companies",
      color: "#ff6b35",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2.8L17 6.5L10 10.2L3 6.5L10 2.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M3 10.2L10 13.9L17 10.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".72" />
          <path d="M3 13.8L10 17.5L17 13.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".42" />
          <circle cx="10" cy="6.5" r="1.4" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Data Isolation",
      desc: "Keep each company’s data private",
      color: "#5ea8ff",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="5.8" height="12" rx="1.8" stroke="currentColor" strokeWidth="1.55" />
          <rect x="11.7" y="4" width="5.8" height="12" rx="1.8" stroke="currentColor" strokeWidth="1.55" strokeOpacity=".75" />
          <line x1="10" y1="2.5" x2="10" y2="17.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2.2" strokeOpacity=".65" />
          <circle cx="5.4" cy="10" r="1.2" fill="currentColor" />
          <circle cx="14.6" cy="10" r="1.2" fill="currentColor" fillOpacity=".75" />
        </svg>
      ),
    },
    {
      title: "Company Customization",
      desc: "Configure branding, roles and workflows",
      color: "#48e8cb",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 2.6L16.2 5.1V9.7C16.2 13.5 13.5 16.5 10 17.6C6.5 16.5 3.8 13.5 3.8 9.7V5.1L10 2.6Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
          <path d="M7.3 10.2L9.2 12.1L13.1 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Flexible Subscriptions",
      desc: "Enable services based on business needs",
      color: "#9ca3af",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.6" y="4" width="14.8" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="13" cy="6.5" r="1.6" fill="currentColor" />
          <rect x="2.6" y="11" width="14.8" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.55" strokeOpacity=".6" />
          <circle cx="6.8" cy="13.5" r="1.6" fill="currentColor" fillOpacity=".6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="page arch">
      <Title i={2} />
      <p className="subtitle">
        A multi-tenant SaaS platform where each company manages its own teams,
        projects and data while sharing the same technology.
      </p>

      <div className="saasCanvas">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1456 438">
          {positions.map((x, i) => (
            <Flow
              key={x}
              d={
                "M728 92 V120 Q728 140 " +
                (728 + Math.sign(x - 728) * 24) +
                " 140 H" +
                (x - Math.sign(x - 728) * 24) +
                " Q" +
                x +
                " 140 " +
                x +
                " 158 V176"
              }
              color={companies[i].color}
              delay={-i * 0.55}
              width={1.9}
            />
          ))}
        </svg>

        <button className="rootNode" onClick={() => setAdmin(true)}>
          <Logo size={46} />
          <div className="text-left">
            <div className="rootTitle">Utility Vision</div>
            <small>Super Admin</small>
          </div>
          <ArrowUpRight className="ml-auto rootArrow" size={20} />
        </button>

        <div className="isolationPill">
          <LockKeyhole size={13} />
          Multi-tenancy · Private company data
        </div>

        <AnimatePresence>
          {positions.map((x, i) => {
            const a = companies[i];
            return (
              <motion.button
                key={a.name}
                className="tenantCard chosen"
                style={{ ...theme(a.color), width: 418 }}
                animate={{ left: x, opacity: 1, y: 0 }}
                initial={{ left: x, y: -14, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setCompany(i)}
              >
                <div className="tenantTop">
                  <span className="brandicon">{a.code}</span>
                  <div>
                    <strong>{a.name}</strong>
                    <small>{a.tier}</small>
                  </div>
                  <span className="lockChip">
                    <LockKeyhole size={13} />
                  </span>
                </div>
                <div className="companyRole">Company Admin</div>
                <div className="tenantRows">
                  <div className="tenantIconRow" title="Roles">
                    <UserRoundCog size={14} />
                    <span>{a.roles}</span>
                  </div>
                  <div className="tenantIconRow" title="Services">
                    <Layers3 size={14} />
                    <div className="chipRow">
                      {a.services.map((s) => (
                        <i key={s} className="svcChip">
                          {s}
                        </i>
                      ))}
                    </div>
                  </div>
                  <div className="tenantIconRow" title="Controls">
                    <ShieldCheck size={14} />
                    <p>{a.controls}</p>
                  </div>
                </div>
                <div className="tenantFoot">
                  <Database size={13} />
                  {a.storage}
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="archPillars">
        {pillars.map((p, i) => (
          <div key={p.title} className="pillarCard" style={theme(p.color)}>
            <div className="pillarIcon">{p.icon}</div>
            <div className="pillarText">
              <div className="pillarHead">
                <strong>{p.title}</strong>
                <span>{fmt(i + 1)}</span>
              </div>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {admin && (
        <Pop label="Super Admin" close={() => setAdmin(false)}>
          <div className="detail">
            <span className="kicker">Proposed platform controls</span>
            <h2>Utility Vision Super Admin</h2>
            <List rows={data.admin} />
            <p>
              Company admins run their own teams day to day. Our support team
              would only step in with permission when a customer needs help.
            </p>
          </div>
        </Pop>
      )}
    </div>
  );
}

const PREVIEW_BLOCKS = [
  { name: "Q", acres: "31 ac", x: 823, y: 465, p: blocks[16].path, label: false },
  { name: "P", acres: "18 ac", x: 814, y: 542, p: blocks[15].path, label: true },
  { name: "J", acres: "16/32", x: 825, y: 654, p: blocks[9].path, label: true },
  { name: "I", acres: "31 ac", x: 826, y: 749, p: blocks[8].path, label: false },
  { name: "K", acres: "9 ac", x: 1090, y: 600, p: blocks[10].path, label: true },
  { name: "M", acres: "21 ac", x: 1216, y: 690, p: blocks[12].path, label: true },
  { name: "N", acres: "16 ac", x: 1372, y: 600, p: blocks[13].path, label: true },
];

const FLIGHT_PATH =
  "M665 508 H978 V556 H665 V626 H990 V670 H665";
const CREW_ROUTE_PATH = "M664 714 L664 654 L826 654";

function ServiceMapVisual({
  service,
  reduced,
}: {
  service: number;
  reduced: boolean;
}) {
  const m = models[service];
  return (
    <div className={"serviceMap svcLayer" + service}>
      <svg
        viewBox="605 478 905 220"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-label={m.badge}
      >
        <defs>
          <clipPath id="svcBlockJ">
            <path d={blocks[9].path} />
          </clipPath>
          <clipPath id="svcArrayAll">
            {PREVIEW_BLOCKS.map((b) => (
              <path key={b.name} d={b.p} />
            ))}
          </clipPath>
          <pattern
            id="svcHatchBlue"
            patternUnits="userSpaceOnUse"
            width="10"
            height="10"
            patternTransform="rotate(35)"
          >
            <rect width="10" height="10" fill="#549fff" fillOpacity=".16" />
            <path
              d="M0 0V10"
              stroke="#549fff"
              strokeWidth="2.4"
              strokeOpacity=".55"
            />
          </pattern>
          <pattern
            id="svcHatchOrange"
            patternUnits="userSpaceOnUse"
            width="12"
            height="12"
            patternTransform="rotate(-35)"
          >
            <rect width="12" height="12" fill="#ff6633" fillOpacity=".2" />
            <path
              d="M0 0V12"
              stroke="#ff8a5c"
              strokeWidth="3"
              strokeOpacity=".62"
            />
          </pattern>
          <pattern
            id="svcGrid"
            width="42"
            height="42"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M42 0H0V42"
              fill="none"
              stroke="#49e2c5"
              strokeOpacity=".22"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="thermalHot1">
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="18%" stopColor="#ffe14a" />
            <stop offset="44%" stopColor="#ff5b1f" />
            <stop offset="72%" stopColor="#b91678" stopOpacity=".75" />
            <stop offset="100%" stopColor="#280b6e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="thermalHot2">
            <stop offset="0%" stopColor="#ffd94a" />
            <stop offset="35%" stopColor="#ff5e28" stopOpacity=".85" />
            <stop offset="72%" stopColor="#941879" stopOpacity=".55" />
            <stop offset="100%" stopColor="#280b6e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="thermalBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="25%" stopColor="#ffcb2f" />
            <stop offset="55%" stopColor="#ff4d24" />
            <stop offset="80%" stopColor="#7b1480" />
            <stop offset="100%" stopColor="#170b47" />
          </linearGradient>
          <linearGradient id="scanSweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#549fff" stopOpacity="0" />
            <stop offset="75%" stopColor="#549fff" stopOpacity=".18" />
            <stop offset="100%" stopColor="#a7d2ff" stopOpacity=".85" />
          </linearGradient>
          <linearGradient id="thermSweep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff9a5c" stopOpacity="0" />
            <stop offset="80%" stopColor="#ff6a33" stopOpacity=".24" />
            <stop offset="100%" stopColor="#ffe17d" stopOpacity=".9" />
          </linearGradient>
          <filter id="flirMap" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.28 0.35 0.08 0 0.08
                      0.06 0.14 0.18 0 0.02
                      0.32 0.20 0.55 0 0.22
                      0    0    0    1 0"
            />
          </filter>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <image
          href={media["tupelo.jpg"]}
          x="0"
          y="0"
          width="2216"
          height="1411"
          filter={service === 3 ? "url(#flirMap)" : undefined}
          opacity={service === 3 ? 0.92 : 0.86}
        />
        <rect
          x="605"
          y="408"
          width="905"
          height="398"
          fill={
            service === 3 ? "#140438" : service === 2 ? "#031a18" : "#070b12"
          }
          opacity={service === 3 ? 0.34 : 0.26}
        />

        {service === 0 && (
          <g>
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill={b.name === "J" ? "#ff6633" : "#ffffff"}
                fillOpacity={b.name === "J" ? 0.14 : 0.03}
                stroke={b.name === "J" ? "#ff7a49" : "#ffffff"}
                strokeOpacity={b.name === "J" ? 0.92 : 0.25}
                strokeWidth={b.name === "J" ? 2.4 : 1.1}
              />
            ))}
            <g clipPath="url(#svcBlockJ)">
              <rect
                x="651"
                y="611"
                width="175"
                height="88"
                fill="url(#svcHatchOrange)"
              >
                {!reduced && (
                  <animate
                    attributeName="width"
                    values="0;175;175;0"
                    keyTimes="0;0.58;0.9;1"
                    dur="4.6s"
                    repeatCount="indefinite"
                  />
                )}
              </rect>
            </g>
            <path
              d={CREW_ROUTE_PATH}
              fill="none"
              stroke="#ff9666"
              strokeOpacity=".55"
              strokeWidth="2.4"
              strokeDasharray="6 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={CREW_ROUTE_PATH}
              fill="none"
              stroke="#ffb28f"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray="16 84"
              className="pulsepath"
            />
            <g transform="translate(826,654)">
              {!reduced && (
                <circle
                  className="mapPingRing"
                  r="8"
                  fill="none"
                  stroke="#ff7a49"
                  strokeWidth="2"
                />
              )}
              <circle r="13" fill="#ff6633" fillOpacity=".24" />
              <circle
                r="6.5"
                fill="#ff6633"
                stroke="#fff"
                strokeWidth="2.2"
                filter="url(#glow)"
              />
              <line
                x1="0"
                y1="-10"
                x2="0"
                y2="-40"
                stroke="#ff8a5c"
                strokeWidth="1.5"
              />
              <rect
                x="-82"
                y="-70"
                width="164"
                height="30"
                rx="8"
                fill="#0d1016f2"
                stroke="#ff7a49"
                strokeWidth="1.4"
              />
              <circle cx="-68" cy="-55" r="3.8" fill="#ff7a49" />
              <text
                x="-56"
                y="-50"
                fill="#ffffff"
                fontSize="12.5"
                fontWeight="600"
              >
                Crew A · +4 ac logged
              </text>
            </g>
            <g transform="translate(1214,678)">
              <circle r="11" fill="#49e2c5" fillOpacity=".2" />
              <circle r="5.5" fill="#49e2c5" stroke="#fff" strokeWidth="2" />
              <rect
                x="14"
                y="-14"
                width="142"
                height="28"
                rx="8"
                fill="#0d1016f0"
                stroke="#49e2c570"
                strokeWidth="1.2"
              />
              <text
                x="26"
                y="4.5"
                fill="#e6fdf7"
                fontSize="12.5"
                fontWeight="550"
              >
                GPS · Signed PDF
              </text>
            </g>
          </g>
        )}

        {service === 1 && (
          <g>
            {PREVIEW_BLOCKS.map((b) => (
              <g key={b.name}>
                <path
                  d={b.p}
                  fill={b.name === "J" ? "url(#svcHatchBlue)" : "#549fff"}
                  fillOpacity={b.name === "J" ? 1 : 0.14}
                  stroke={b.name === "J" ? "#91c4ff" : "#549fff"}
                  strokeOpacity={b.name === "J" ? 1 : 0.78}
                  strokeWidth={b.name === "J" ? 3 : 1.7}
                />
                {b.label && (
                  <>
                    <rect
                      x={b.x - 42}
                      y={b.y - 13}
                      width="84"
                      height="26"
                      rx="6"
                      fill="#08101be8"
                      stroke={b.name === "J" ? "#77b5ff" : "#549fff66"}
                      strokeWidth="1.2"
                    />
                    <text
                      x={b.x}
                      y={b.y + 4.5}
                      textAnchor="middle"
                      fill="#fff"
                      fontSize="12.5"
                      fontWeight="600"
                    >
                      {b.name} · {b.acres}
                    </text>
                  </>
                )}
              </g>
            ))}
            {INVERTERS.filter(([x, y]) => y > 474 && y < 712 && x > 620).map(
              ([x, y], i) => (
                <rect
                  key={i}
                  x={x - 4.5}
                  y={y - 4.5}
                  width="9"
                  height="9"
                  rx="2"
                  fill="#ffd24a"
                  stroke="#111"
                  strokeWidth="1.3"
                />
              ),
            )}
            {CULVERTS.filter(([x, y]) => y > 474 && y < 712 && x > 620).map(
              ([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#2cd4ff"
                  stroke="#08101b"
                  strokeWidth="1.5"
                />
              ),
            )}
            <rect
              x="605"
              y="464"
              width="120"
              height="260"
              fill="url(#scanSweep)"
            >
              {!reduced && (
                <animate
                  attributeName="x"
                  values="520;1460"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              )}
            </rect>
            <g transform="translate(1254,496)">
              <rect
                width="228"
                height="30"
                rx="8"
                fill="#09121ef0"
                stroke="#549fff80"
                strokeWidth="1.3"
              />
              <text
                x="14"
                y="20"
                fill="#cde4ff"
                fontSize="12.5"
                fontWeight="600"
              >
                337 ac · 19 blocks · Map live
              </text>
            </g>
          </g>
        )}

        {service === 2 && (
          <g>
            <rect
              x="605"
              y="464"
              width="905"
              height="260"
              fill="url(#svcGrid)"
            />
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill="#49e2c5"
                fillOpacity=".09"
                stroke="#49e2c5"
                strokeOpacity=".62"
                strokeWidth="1.6"
              />
            ))}
            <path
              d="M998 548 C1035 516 1140 512 1175 552 C1195 578 1172 640 1135 658 C1088 674 1018 652 998 612 Z"
              fill="#49e2c5"
              fillOpacity=".24"
              stroke="#76ffe4"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            <ellipse
              cx="940"
              cy="656"
              rx="42"
              ry="26"
              fill="#ffae42"
              fillOpacity=".3"
              stroke="#ffbe63"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <path
              d={FLIGHT_PATH}
              fill="none"
              stroke="#b7fff0"
              strokeWidth="2.2"
              strokeDasharray="8 7"
              strokeOpacity=".92"
            />
            {[
              [665, 508],
              [978, 508],
              [978, 556],
              [665, 556],
              [665, 626],
              [990, 626],
              [990, 670],
              [665, 670],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#fff"
                stroke="#49e2c5"
                strokeWidth="2"
              />
            ))}
            <g transform={reduced ? "translate(822,548)" : undefined}>
              {!reduced && (
                <animateMotion
                  dur="9s"
                  repeatCount="indefinite"
                  rotate="auto"
                  path={FLIGHT_PATH}
                />
              )}
              <circle
                r="26"
                fill="#061916d8"
                stroke="#48e8cb"
                strokeOpacity=".65"
                strokeWidth="1.4"
              />
              <circle r="34" fill="#48e8cb" fillOpacity=".14" />
              <line
                x1="-14"
                y1="-14"
                x2="14"
                y2="14"
                stroke="#f0fffa"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line
                x1="14"
                y1="-14"
                x2="-14"
                y2="14"
                stroke="#f0fffa"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {[
                [-14, -14],
                [14, -14],
                [-14, 14],
                [14, 14],
              ].map(([rx, ry], i) => (
                <g key={i}>
                  <circle
                    cx={rx}
                    cy={ry}
                    r="7.5"
                    fill="#48e8cb"
                    fillOpacity=".18"
                    stroke="#7ffce5"
                    strokeWidth="2.1"
                    strokeDasharray="6 3"
                  />
                  <circle cx={rx} cy={ry} r="2.2" fill="#ffffff" />
                </g>
              ))}
              <rect
                x="-6"
                y="-9"
                width="12"
                height="18"
                rx="4"
                fill="#eafffa"
                stroke="#48e8cb"
                strokeWidth="1.8"
              />
              <circle cx="0" cy="-4" r="2.5" fill="#061916" />
              <circle cx="0" cy="4.5" r="2" fill="#48e8cb" />
            </g>
            <path
              d="M1132 548 L1190 513 H1450"
              fill="none"
              stroke="#76ffe4"
              strokeWidth="1.8"
            />
            <rect
              x="1190"
              y="496"
              width="258"
              height="30"
              rx="8"
              fill="#071a18f2"
              stroke="#49e2c5"
              strokeWidth="1.4"
            />
            <text
              x="1208"
              y="516"
              fill="#d8fff6"
              fontSize="13"
              fontWeight="600"
            >
              Overgrowth area · Review
            </text>
          </g>
        )}

        {service === 3 && (
          <g>
            <g clipPath="url(#svcArrayAll)" opacity=".4">
              <rect x="640" y="420" width="840" height="380" fill="#5e158a" />
            </g>
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill="none"
                stroke="#c08cff"
                strokeOpacity=".45"
                strokeWidth="1.3"
              />
            ))}
            <g>
              <circle cx="888" cy="656" r="82" fill="url(#thermalHot1)">
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="74;92;74"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="776" cy="542" r="52" fill="url(#thermalHot2)">
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="46;58;46"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="1222" cy="676" r="50" fill="url(#thermalHot2)" />
              <circle cx="944" cy="500" r="32" fill="url(#thermalHot2)" />
            </g>
            <rect
              x="605"
              y="464"
              width="905"
              height="52"
              fill="url(#thermSweep)"
            >
              {!reduced && (
                <animate
                  attributeName="y"
                  values="420;720"
                  dur="3.8s"
                  repeatCount="indefinite"
                />
              )}
            </rect>
            <g transform="translate(888,656)">
              <circle
                r="32"
                fill="none"
                stroke="#fff"
                strokeWidth="2.1"
                strokeDasharray="10 6"
              />
              <line x1="-44" y1="0" x2="-22" y2="0" stroke="#fff" strokeWidth="1.9" />
              <line x1="22" y1="0" x2="44" y2="0" stroke="#fff" strokeWidth="1.9" />
              <line x1="0" y1="-44" x2="0" y2="-22" stroke="#fff" strokeWidth="1.9" />
              <line x1="0" y1="22" x2="0" y2="44" stroke="#fff" strokeWidth="1.9" />
              <path
                d="M26 -26 L86 -88 H306"
                fill="none"
                stroke="#fff"
                strokeWidth="1.9"
              />
              <rect
                x="86"
                y="-120"
                width="242"
                height="32"
                rx="8"
                fill="#170a2cf2"
                stroke="#ff9c42"
                strokeWidth="1.5"
              />
              <circle cx="102" cy="-104" r="4.2" fill="#ffe14a" />
              <text
                x="114"
                y="-99"
                fill="#ffffff"
                fontSize="13.5"
                fontWeight="600"
              >
                ΔT +18.4°C · Cell hotspot
              </text>
            </g>
            <g transform="translate(1446,516)">
              <rect
                x="-12"
                y="-20"
                width="46"
                height="168"
                rx="9"
                fill="#0d071bf0"
                stroke="#ffffff38"
                strokeWidth="1"
              />
              <text x="11" y="-5" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">
                68°C
              </text>
              <rect
                x="4"
                y="5"
                width="14"
                height="116"
                rx="7"
                fill="url(#thermalBar)"
              />
              <text x="11" y="139" textAnchor="middle" fill="#c7b8e6" fontSize="11" fontWeight="550">
                22°C
              </text>
            </g>
          </g>
        )}
      </svg>
      <b>
        <span className="svcBadgeDot" style={{ background: m.color }} />
        {m.badge}
      </b>
    </div>
  );
}

function Commercial() {
  const reduced = useReducedMotion();
  const [service, select] = useState(0),
    [auto, setAuto] = useState(!reduced),
    [report, show] = useState(false);
  const m = models[service],
    ActiveIcon = serviceIcons[service];

  useEffect(() => {
    if (!auto || report || reduced) return;
    const id = setTimeout(() => select((s) => (s + 1) % models.length), 4600);
    return () => clearTimeout(id);
  }, [service, auto, report, reduced]);

  return (
    <div className="page revenue" style={theme(m.color)}>
      <Title i={3}>
        <button
          className="actionPill"
          onClick={() => setAuto(!auto)}
          aria-label={auto ? "Pause service loop" : "Play service loop"}
        >
          {auto ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
          {auto ? "Looping" : "Paused"}
        </button>
      </Title>
      <p className="subtitle">
        Companies can offer field reporting as a core subscription and expand
        client access to spatial intelligence, drone surveys and thermal
        inspections.
      </p>
      <div className="services">
        <div className="servicesNav">
          <div className="kicker">Available modules</div>
          <h2>Explore services</h2>
          {models.map((a, i) => {
            const Icon = serviceIcons[i];
            const active = service === i;
            const isCore = i === 0;
            return (
              <button
                className="serviceItem"
                key={a.name}
                style={theme(a.color)}
                aria-pressed={active}
                onClick={() => select(i)}
              >
                <Icon size={20} />
                <span>{a.name}</span>
                <em className={"svcStatus " + (isCore ? "live" : "proposed")}>
                  {isCore ? "Live" : "Proposed"}
                </em>
                <i className="svcCheck">{active && <Check size={13} />}</i>
                {active && auto && !report && !reduced && (
                  <motion.span
                    key={service + "-bar"}
                    className="loopProgress"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.6, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
          <p className="serviceDescription">{m.features}</p>
        </div>
        <div className="mock">
          <div className="mockHead">
            <Logo size={26} />
            <strong>UV Dashboard</strong>
            <span className="headSep" />
            <span className="headSite">Tupelo Solar</span>
            <div className="ml-auto flex items-center gap-3">
              <span
                className={
                  "headEnabled " + (service === 0 ? "isLive" : "isProposed")
                }
              >
                <CheckCheck size={14} />{" "}
                {service === 0 ? "Existing core" : "Proposed add-on"}
              </span>
              <span className="headBadge">Simulated preview</span>
            </div>
          </div>
          <motion.div
            key={service}
            initial={{ opacity: 0.35, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            className="preview"
          >
            <div className="previewTitleRow">
              <ActiveIcon size={22} color={m.color} />
              <h2>{m.title}</h2>
              <span className="previewTierPill">{m.badge}</span>
            </div>
            <div className="serviceMapWrap">
              <ServiceMapVisual service={service} reduced={!!reduced} />
              <div className="kpiOverlay">
                {m.kpis.map(([val, lbl]) => (
                  <div key={lbl}>
                    <strong>{val}</strong>
                    <span>{lbl}</span>
                  </div>
                ))}
              </div>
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
            <span className="kicker" style={{ color: m.color }}>
              Sample report · Tupelo Solar
            </span>
            <h2>{m.label}</h2>
            <p>
              {
                [
                  "Crews log mowing, spraying, photos and safety checks offline—with GPS routes attached. Once synced and signed, approved updates appear right in UV Dashboard.",
                  "Block J shows 16 of 32 acres complete on the real site map. Spatial intelligence lets teams and owners search panel blocks, inverters and culverts in one place.",
                  "Drone flights turn aerial imagery into simple maps that highlight where grass or brush is starting to grow along rows and wetlands.",
                  "Thermal imaging spots warmer areas on solar panels so a qualified inspector knows exactly where to double-check before sending out a crew.",
                ][service]
              }
            </p>
            <div className="muted">
              Sample preview only—no live inspection data is attached here.
            </div>
          </div>
        </Pop>
      )}
    </div>
  );
}

function Roadmap() {
  const reduced = useReducedMotion();
  const [track, set] = useState(0),
    [auto, setAuto] = useState(!reduced),
    t = tracks[track];

  useEffect(() => {
    if (!auto || reduced) return;
    const id = setTimeout(() => set((s) => (s + 1) % tracks.length), 4600);
    return () => clearTimeout(id);
  }, [track, auto, reduced]);

  return (
    <div className="page roadmap">
      <Title i={4}>
        <button
          className="actionPill"
          onClick={() => setAuto(!auto)}
          aria-label={auto ? "Pause roadmap loop" : "Play roadmap loop"}
        >
          {auto ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
          {auto ? "Looping" : "Paused"}
        </button>
      </Title>
      <p className="subtitle">
        Running stability, subscriptions, drone readiness and multi-tenancy in
        parallel.
      </p>
      <div className="masterRoad">
        <div className="roadLeft">
          <div className="roadHeader">
            <span>Proposed Development Priorities</span>
            <div>
              <span>Q1 2027</span>
              <span>Q2 2027</span>
              <span>Q3 2027</span>
            </div>
          </div>
          <div className="trackList">
            {tracks.map((a, i) => {
              const active = track === i;
              return (
                <button
                  className="track"
                  style={theme(a.color)}
                  aria-pressed={active}
                  key={a.id}
                  onClick={() => set(i)}
                >
                  <div className="trackMeta">
                    <small>{a.id}</small>
                    <strong>{a.name}</strong>
                  </div>
                  <div className="barGrid">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.65 + i * 0.1,
                        ease: "easeOut",
                      }}
                      style={{ width: (a.quarters / 3) * 100 + "%" }}
                    >
                      <span>{a.barLabel}</span>
                      {a.id === "Track 0" && <ArrowRight size={15} />}
                    </motion.div>
                  </div>
                  {active && auto && !reduced && (
                    <motion.i
                      key={track + "-roadbar"}
                      className="loopProgress"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 4.6, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="roadRight">
          <motion.div
            className="workDetail"
            style={theme(t.color)}
            key={t.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="detailTop">
              <span className="kicker">{t.id}</span>
              <span className="gatePill">{t.when}</span>
            </div>
            <h3>{t.name}</h3>
            <List rows={t.scope} />
            <div className="detailFoot">
              {"needs" in t && t.needs && (
                <div>
                  <small>What we need</small>
                  <p>{t.needs}</p>
                </div>
              )}
              <div>
                <small>Expected outcome</small>
                <p>{t.outcome}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [slide, setSlide] = useState(0),
    [overview, setOverview] = useState(false),
    [full, fullscreen] = useState(false),
    [scale, zoom] = useState(1),
    [help, setHelp] = useState(false);
  useEffect(() => {
    const size = () => {
      const nextScale = Math.min(innerWidth / 1600, innerHeight / 900);
      zoom(nextScale);
      document.documentElement.style.setProperty("--scale", String(nextScale));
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
  function go(i: number) {
    setSlide(i);
    setOverview(false);
    setHelp(false);
  }
  function next() {
    if (slide < 4) go(slide + 1);
  }
  function prev() {
    if (slide > 0) go(slide - 1);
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
          !/^[fOo]$/i.test(e.key) &&
          !["PageDown", "PageUp"].includes(e.key)
        )
          return;
      }
      const k = e.key.toLowerCase();
      if (k === "escape") {
        setOverview(false);
        setHelp(false);
        return;
      }
      if (k === "o") {
        setOverview(!overview);
        setHelp(false);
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
      if (+k > 0 && +k <= 5) {
        go(+k - 1);
        return;
      }
      if (overview || help) return;
      if (k === "home") go(0);
      if (k === "end") go(4);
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
            key={slide}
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
                <Architecture />,
                <Commercial />,
                <Roadmap />,
              ][slide]
            }
          </motion.section>
        </AnimatePresence>
        <header>
          <button
            className="wordmark"
            onClick={() => go(0)}
            aria-label="UtilityVision"
          >
            <Logo />
            <span>
              Utility<em>Vision</em>
            </span>
          </button>
          <div className="chapter" aria-live="polite">
            {chapters[slide]}
          </div>
          <div className="utilCluster ml-auto">
            <Tool
              label="Slide overview (O)"
              onClick={() => setOverview(!overview)}
              active={overview}
            >
              <LayoutGrid />
            </Tool>
            <Tool
              label="Keyboard shortcuts (?)"
              active={help}
              onClick={() => setHelp(!help)}
            >
              <span className="help">?</span>
            </Tool>
            <Tool label="Fullscreen (F)" onClick={fs}>
              {full ? <Minimize /> : <Maximize />}
            </Tool>
          </div>
        </header>
        <footer>
          <div className="counter">
            {fmt(slide + 1)} <span>/ 05</span>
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
            <Tool label="Previous" onClick={prev} disabled={slide === 0}>
              <ArrowLeft />
            </Tool>
            <Tool label="Next" onClick={next} disabled={slide === 4}>
              <ArrowRight />
            </Tool>
          </div>
        </footer>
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
                Layers3,
                SquareStack,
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
                ["←   →", "Previous / next slide"],
                ["1 – 5", "Jump to a slide"],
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
