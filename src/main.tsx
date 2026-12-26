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
  Focus,
  Search,
  Flame,
  Waypoints,
  House,
  ChartNoAxesCombined,
  Images,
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
const iconSet = [Smartphone, Monitor, PanelsTopLeft];
const layerIcons = [HardHat, Layers3, Drone];
const serviceIcons = [HardHat, MapIcon, Drone, Flame, Waypoints];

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
const OBSERVATIONS: Array<[number, number, string]> = [
  [1066, 470, "#ffaa33"],
  [1061, 520, "#ffaa33"],
  [1106, 535, "#ffaa33"],
  [1132, 566, "#49e2c5"],
  [1258, 546, "#49e2c5"],
  [1100, 668, "#ffaa33"],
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
  const manual = useRef(false),
    reduced = useReducedMotion(),
    [wide, setWide] = useState(!!reduced);
  useEffect(() => {
    if (!reduced && !wide && !manual.current) {
      const id = setTimeout(() => setWide(true), 4400);
      return () => clearTimeout(id);
    }
  }, [wide, reduced]);
  return (
    <div className="hero">
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: wide ? 1 : 1.17 }}
        transition={{ duration: 3.2, ease: [0.22, 0.61, 0.36, 1] }}
        style={{ transformOrigin: "73% 45%" }}
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src={media["aerial.png"]}
          alt="Solar arrays at sunset"
        />
        <svg viewBox="0 0 1600 900" className="absolute inset-0 w-full h-full">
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
              <span key={name} className="sitePin" style={{ left: x, top: y }}>
                <i />
                {name}
              </span>
            ))}
            <div className="core">
              <Logo size={68} />
            </div>
          </motion.div>
        )}
      </motion.div>
      <div className="shade" />
      <div className="heroText">
        <div className="eyebrow">
          <b />
        </div>
        <h1>
          Utility Vision <br />
          as a <em>SaaS</em> Platform
        </h1>
        <p>
          A shared platform for solar companies to manage field operations,
          understand their assets, and anticipate maintenance needs.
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

function PhoneStatus({ time, dark = true }: { time: string; dark?: boolean }) {
  const fg = dark ? "#f4f4f6" : "#f4f4f6";
  return (
    <div className="pStatus" style={{ color: fg }}>
      <span>{time}</span>
      <svg width="42" height="10" viewBox="0 0 42 10" aria-hidden="true">
        <rect x="0" y="6" width="2.4" height="4" rx="0.8" fill={fg} />
        <rect x="3.8" y="4.2" width="2.4" height="5.8" rx="0.8" fill={fg} />
        <rect x="7.6" y="2.2" width="2.4" height="7.8" rx="0.8" fill={fg} />
        <rect x="11.4" y="0.5" width="2.4" height="9.5" rx="0.8" fill={fg} />
        <path
          d="M18 3.2 Q22 -0.2 26 3.2 M19.8 5.5 Q22 3.3 24.2 5.5 M21.4 7.7 H22.6"
          fill="none"
          stroke={fg}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <rect
          x="29"
          y="1.2"
          width="11"
          height="7.6"
          rx="2"
          fill="none"
          stroke={fg}
          strokeOpacity=".6"
          strokeWidth="1"
        />
        <rect x="30.6" y="2.8" width="7.8" height="4.4" rx="0.9" fill={fg} />
        <rect x="40.6" y="3.5" width="1.2" height="3" rx="0.6" fill={fg} />
      </svg>
    </div>
  );
}

function DailyMetricsPhone() {
  return (
    <div className="pScreen pDark">
      <PhoneStatus time="9:22" />
      <div className="pNav">
        <span className="pBack">‹ Back</span>
        <div className="pTitle">
          <b>Daily Metrics</b>
          <small>Dec 26</small>
        </div>
        <span style={{ width: 28 }} />
      </div>
      <div className="pBody">
        <div className="pCard">
          <div className="pCardHead">
            <div className="pBadgeIcon">
              <ChartNoAxesCombined size={11} />
            </div>
            <div>
              <strong>Submitted metrics</strong>
              <small>Tupelo Solar Site</small>
            </div>
            <span className="pEdit">Edit</span>
          </div>
          <div className="pGrid">
            <div>
              <small>Wicking Array</small>
              <b>
                40 <i>ac</i>
              </b>
            </div>
            <div>
              <small>Mowing</small>
              <b>
                16 <i>ac</i>
              </b>
            </div>
            <div>
              <small>Water Usage</small>
              <b>
                200 <i>gal</i>
              </b>
            </div>
            <div>
              <small>Operators</small>
              <b>4</b>
            </div>
          </div>
        </div>
        <div className="pCard">
          <div className="pRowHead">
            <span>Production progress</span>
            <small>Block J</small>
          </div>
          {[
            ["Mowing", "50%", "#ff6633"],
            ["Spraying", "82%", "#549fff"],
            ["Equipment", "100%", "#49e2c5"],
          ].map(([label, pct, col]) => (
            <div className="pProgRow" key={label}>
              <div>
                <span>{label}</span>
                <b style={{ color: col }}>{pct}</b>
              </div>
              <div className="pBar">
                <i style={{ width: pct, background: col }} />
              </div>
            </div>
          ))}
        </div>
        <div className="pSync">
          <span className="pDot" />
          <span>Synced · Offline ready</span>
          <small>09:21</small>
        </div>
      </div>
      <div className="pTabBar">
        <span className="active">
          <House size={11} />
          Home
        </span>
        <span>
          <ChartNoAxesCombined size={11} />
          Activity
        </span>
        <span>
          <Focus size={11} />
          Map
        </span>
      </div>
      <div className="pHomeBar" />
    </div>
  );
}

function DailyReportPhone() {
  return (
    <div className="pScreen pDark">
      <PhoneStatus time="9:33" />
      <div className="pNav">
        <span className="pBack">‹ Back</span>
        <div className="pTitle">
          <b>Daily Report</b>
        </div>
        <span className="pSigned">
          <Check size={8} /> Signed
        </span>
      </div>
      <div className="pMeta">
        <span>Sat, 12/26/2026</span>
        <span>Job #9999</span>
      </div>
      <div className="pPaper">
        <div className="pPaperHead">
          <div>
            <strong>Tupelo Solar Site</strong>
            <small>Gainesville, Florida · 32608</small>
          </div>
          <div className="pWickd">
            <b>W</b>
            <span>WICK&apos;D</span>
          </div>
        </div>
        <div className="pSectionBar">WEATHER</div>
        <div className="pWeather">
          <div>
            <small>9 AM</small>
            <b>86°F</b>
            <span>Wind 8 mph</span>
          </div>
          <div>
            <small>12 PM</small>
            <b>93°F</b>
            <span>Partly cloudy</span>
          </div>
          <div>
            <small>4 PM</small>
            <b>82°F</b>
            <span>Wind 5 mph</span>
          </div>
        </div>
        <div className="pWeatherMeta">Hi 93°F / Lo 75°F · Precip 0.20 in</div>
        <div className="pSectionBar">GENERAL NOTES</div>
        <div className="pNotes">
          <div>
            <b>1. Equipment</b> — Pre-op inspection complete.
          </div>
          <div>
            <b>2. Weather</b> — Clear radar window all shift.
          </div>
          <div>
            <b>3. Chemical</b> — Mix inventory verified on site.
          </div>
        </div>
        <div className="pSectionBar">APPROVAL</div>
        <div className="pSigRow">
          <div>
            <small>Crew Lead</small>
            <div className="pSigLine">J. Carter</div>
          </div>
          <span className="pStamp">VERIFIED</span>
        </div>
      </div>
      <div className="pHomeBar" />
    </div>
  );
}

function Product() {
  const [app, setApp] = useState(0),
    [screen, setScreen] = useState(-1);
  return (
    <div className="page built">
      <Title i={1} />
      <p className="subtitle">
        Utility Vision already connects field crews, management and clients
        through a shared operational system.
      </p>
      <div className="ecosystem">
        <svg viewBox="0 0 1456 505" className="absolute inset-0">
          <Flow d="M362 142H412 Q442 142 442 172 V222 Q442 252 472 252 H500" />
          <Flow d="M500 252 H362" color="#61a5ff" delay={-0.5} />
          <Flow
            d="M500 252 H472 Q442 252 442 282 V332 Q442 362 412 362 H362"
            color="#50dfc1"
            delay={-1.3}
          />
          <Flow d="M584 252H800" color={layers[app].color} />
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
          <Database size={34} />
          <span>UV Database</span>
        </div>
        <motion.div
          key={app}
          className={"productView " + (app === 0 ? "mobile" : "desktop")}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {app === 0 ? (
            <>
              <button
                aria-label="Open Daily metrics"
                className="phoneFrame shot0"
                onClick={() => setScreen(3)}
              >
                <DailyMetricsPhone />
              </button>
              <button
                aria-label="Open Signed daily report"
                className="phoneFrame shot1"
                onClick={() => setScreen(5)}
              >
                <DailyReportPhone />
              </button>
              <button
                aria-label="Open Daily field hub"
                className="phoneFrame shot2"
                onClick={() => setScreen(0)}
              >
                <img src={pictures[0][0]} alt="Daily field hub" />
              </button>
            </>
          ) : (
            <button
              aria-label={"Open " + apps[app].screens[0]}
              className="desktopFrame"
              onClick={() => setScreen(0)}
            >
              <img src={pictures[app][0]} alt={apps[app].screens[0]} />
            </button>
          )}
        </motion.div>
        <div className="shotbar">
          <button onClick={() => setScreen(0)} className="textLink">
            <Images />
            Explore 6 screens <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
      {screen !== -1 && (
        <Gallery group={app} start={screen} close={() => setScreen(-1)} />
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
  const [added, add] = useState(false),
    [company, setCompany] = useState(0),
    [admin, setAdmin] = useState(false);
  const count = added ? 4 : 3,
    gap = 1380 / count,
    positions = companies
      .slice(0, count)
      .map((_, i) => 728 + gap * (i - (count - 1) / 2));
  const pillars = [
    [Layers3, "Shared codebase", "One release upgrades every company at once."],
    [
      LockKeyhole,
      "Row-level isolation",
      "Tenant ID enforced in the database and every API call.",
    ],
    [
      ShieldCheck,
      "White-label control",
      "Each company owns its brand, roles, workflows and clients.",
    ],
    [
      Plus,
      "Rapid onboarding",
      "New tenants launch in minutes without separate servers.",
    ],
  ] as const;

  return (
    <div className="page arch">
      <Title i={2}>
        <button
          className="outline onboardBtn"
          onClick={() => {
            add(!added);
            setCompany(added ? 0 : 3);
          }}
        >
          {added ? <RotateCcw size={18} /> : <Plus size={18} />}
          {added ? "Reset simulation" : "Onboard a company"}
        </button>
      </Title>
      <p className="subtitle">
        One product to maintain. Each company runs inside its own isolated SaaS
        workspace with its own people, brand, data and services.
      </p>

      <div className="saasCanvas">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1456 432">
          {positions.map((x, i) => (
            <Flow
              key={x}
              d={
                "M728 96 V120 Q728 140 " +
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
          <div className="flex items-center gap-4 w-full">
            <Logo size={46} />
            <div className="text-left">
              <div className="rootTitle">Utility Vision</div>
              <small>Super Admin · Control Plane</small>
            </div>
            <ArrowUpRight className="ml-auto rootArrow" size={20} />
          </div>
          <div className="rootTags">
            <span>Provisioning</span>
            <span>Subscriptions</span>
            <span>Feature flags</span>
            <span>Support</span>
          </div>
        </button>

        <div className="isolationPill">
          <LockKeyhole size={13} />
          Strict tenant isolation · Tenant ID on every record
        </div>

        <AnimatePresence>
          {positions.map((x, i) => {
            const a = companies[i];
            return (
              <motion.button
                key={a.name}
                className={"tenantCard " + (company === i ? "chosen" : "")}
                style={{ ...theme(a.color), width: count === 4 ? 320 : 418 }}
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
                  <div>
                    <small>People &amp; Roles</small>
                    <span>{a.roles}</span>
                  </div>
                  <div>
                    <small>Enabled Services</small>
                    <div className="chipRow">
                      {a.services.map((s) => (
                        <i key={s} className="svcChip">
                          {s}
                        </i>
                      ))}
                    </div>
                  </div>
                  <div>
                    <small>Apps &amp; Controls</small>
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
        {pillars.map(([Icon, title, desc]) => (
          <div key={title}>
            <div className="pillarIcon">
              <Icon size={18} />
            </div>
            <div>
              <strong>{title}</strong>
              <p>{desc}</p>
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
              Company admins manage their teams. Platform support would need
              authorized access to investigate a customer issue.
            </p>
          </div>
        </Pop>
      )}
    </div>
  );
}

const PREVIEW_BLOCKS = [
  { name: "Q", acres: "31 ac", x: 823, y: 465, p: blocks[16].path },
  { name: "P", acres: "18 ac", x: 814, y: 542, p: blocks[15].path },
  { name: "J", acres: "16/32", x: 825, y: 654, p: blocks[9].path },
  { name: "I", acres: "31 ac", x: 826, y: 749, p: blocks[8].path },
  { name: "K", acres: "9 ac", x: 1090, y: 600, p: blocks[10].path },
  { name: "M", acres: "21 ac", x: 1216, y: 712, p: blocks[12].path },
  { name: "N", acres: "16 ac", x: 1372, y: 600, p: blocks[13].path },
];

const FLIGHT_PATH =
  "M665 446 H980 V496 H665 V546 H965 V628 H990 V680 H665 V736 H990";
const CONNECTED_DRONE_PATH = "M1080 515 Q965 510 925 605 T825 655";
const CREW_ROUTE_PATH = "M668 790 L668 654 L760 654";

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
        viewBox="605 408 905 398"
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
          opacity={service === 3 ? 0.92 : service === 4 ? 0.72 : 0.86}
        />
        <rect
          x="605"
          y="408"
          width="905"
          height="398"
          fill={
            service === 3
              ? "#140438"
              : service === 4
                ? "#0b0918"
                : service === 2
                  ? "#031a18"
                  : "#070b12"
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
                fillOpacity={b.name === "J" ? 0.16 : 0.03}
                stroke={b.name === "J" ? "#ff7a49" : "#ffffff"}
                strokeOpacity={b.name === "J" ? 0.95 : 0.28}
                strokeWidth={b.name === "J" ? 2.6 : 1.2}
              />
            ))}
            <g clipPath="url(#svcBlockJ)">
              <rect
                x="651"
                y="610"
                width="175"
                height="90"
                fill="url(#svcHatchOrange)"
              >
                {!reduced && (
                  <animate
                    attributeName="width"
                    values="110;210;110"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                )}
              </rect>
            </g>
            <path
              d={CREW_ROUTE_PATH}
              fill="none"
              stroke="#ff9666"
              strokeWidth="3.2"
              strokeDasharray="10 8"
              strokeLinecap="round"
              className="pulsepath"
              pathLength={100}
            />
            <g transform="translate(760,654)">
              {!reduced && (
                <animateMotion
                  dur="6s"
                  repeatCount="indefinite"
                  path="M0 0 H185 V28 H0 Z"
                />
              )}
              <circle r="18" fill="#ff6633" fillOpacity=".28" />
              <circle
                r="8"
                fill="#ff6633"
                stroke="#fff"
                strokeWidth="2.5"
                filter="url(#glow)"
              />
            </g>
            <g transform="translate(778,616)">
              <rect
                x="0"
                y="-34"
                width="180"
                height="30"
                rx="8"
                fill="#0d0f14ee"
                stroke="#ff6633"
                strokeWidth="1.5"
              />
              <circle cx="14" cy="-19" r="4" fill="#ff6633" />
              <text
                x="26"
                y="-14"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
              >
                Crew A · 4 ac logged
              </text>
            </g>
            <g transform="translate(1196,706)">
              <circle r="14" fill="#49e2c5" fillOpacity=".2" />
              <circle r="6" fill="#49e2c5" stroke="#fff" strokeWidth="2" />
              <rect
                x="14"
                y="-14"
                width="138"
                height="28"
                rx="7"
                fill="#0d0f14e8"
                stroke="#49e2c566"
                strokeWidth="1.2"
              />
              <text
                x="25"
                y="5"
                fill="#e8fdf8"
                fontSize="13"
                fontWeight="500"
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
                  strokeWidth={b.name === "J" ? 3 : 1.8}
                />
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
                  y={b.y + 5}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="13"
                  fontWeight="600"
                >
                  {b.name} · {b.acres}
                </text>
              </g>
            ))}
            {INVERTERS.filter(([x, y]) => y > 410 && y < 800 && x > 620).map(
              ([x, y], i) => (
                <rect
                  key={i}
                  x={x - 5}
                  y={y - 5}
                  width="10"
                  height="10"
                  rx="2"
                  fill="#ffd24a"
                  stroke="#111"
                  strokeWidth="1.4"
                />
              ),
            )}
            {CULVERTS.filter(([x, y]) => y > 410 && y < 800 && x > 620).map(
              ([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="5.5"
                  fill="#2cd4ff"
                  stroke="#08101b"
                  strokeWidth="1.6"
                />
              ),
            )}
            <rect
              x="605"
              y="408"
              width="120"
              height="398"
              fill="url(#scanSweep)"
            >
              {!reduced && (
                <animate
                  attributeName="x"
                  values="520;1450"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              )}
            </rect>
            <g transform="translate(1248,434)">
              <rect
                width="228"
                height="32"
                rx="8"
                fill="#09121ee8"
                stroke="#549fff80"
                strokeWidth="1.4"
              />
              <text
                x="14"
                y="21"
                fill="#cde4ff"
                fontSize="13"
                fontWeight="600"
              >
                337 ac · 19 blocks · GIS Active
              </text>
            </g>
          </g>
        )}

        {service === 2 && (
          <g>
            <rect
              x="605"
              y="408"
              width="905"
              height="398"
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
              d="M998 548 C1035 512 1140 508 1175 552 C1195 578 1172 642 1135 662 C1088 680 1018 655 998 612 Z"
              fill="#49e2c5"
              fillOpacity=".26"
              stroke="#76ffe4"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />
            <ellipse
              cx="940"
              cy="656"
              rx="42"
              ry="28"
              fill="#ffae42"
              fillOpacity=".32"
              stroke="#ffbe63"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <path
              d={FLIGHT_PATH}
              fill="none"
              stroke="#b7fff0"
              strokeWidth="2.4"
              strokeDasharray="8 7"
              strokeOpacity=".92"
            />
            {[
              [665, 446],
              [980, 446],
              [980, 496],
              [665, 546],
              [965, 546],
              [990, 628],
              [665, 680],
              [990, 736],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4.5"
                fill="#fff"
                stroke="#49e2c5"
                strokeWidth="2"
              />
            ))}
            <g>
              {!reduced && (
                <animateMotion
                  dur="10s"
                  repeatCount="indefinite"
                  rotate="auto"
                  path={FLIGHT_PATH}
                />
              )}
              <circle r="22" fill="#49e2c5" fillOpacity=".16" />
              <line
                x1="-12"
                y1="-12"
                x2="12"
                y2="12"
                stroke="#e8fff9"
                strokeWidth="2.6"
              />
              <line
                x1="12"
                y1="-12"
                x2="-12"
                y2="12"
                stroke="#e8fff9"
                strokeWidth="2.6"
              />
              {[
                [-12, -12],
                [12, -12],
                [-12, 12],
                [12, 12],
              ].map(([rx, ry], i) => (
                <circle
                  key={i}
                  cx={rx}
                  cy={ry}
                  r="6"
                  fill="none"
                  stroke="#49e2c5"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
              ))}
              <circle r="4.5" fill="#fff" />
            </g>
            <path
              d="M1125 545 L1190 486 H1448"
              fill="none"
              stroke="#76ffe4"
              strokeWidth="2"
            />
            <rect
              x="1190"
              y="454"
              width="260"
              height="32"
              rx="8"
              fill="#071a18ee"
              stroke="#49e2c5"
              strokeWidth="1.5"
            />
            <text
              x="1205"
              y="475"
              fill="#d8fff6"
              fontSize="13.5"
              fontWeight="600"
            >
              Vegetation alert · Encroachment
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
              <circle cx="888" cy="656" r="88" fill="url(#thermalHot1)">
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="78;98;78"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="776" cy="542" r="54" fill="url(#thermalHot2)">
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="48;60;48"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="1222" cy="708" r="58" fill="url(#thermalHot2)" />
              <circle cx="944" cy="466" r="38" fill="url(#thermalHot2)" />
            </g>
            <rect
              x="605"
              y="408"
              width="905"
              height="68"
              fill="url(#thermSweep)"
            >
              {!reduced && (
                <animate
                  attributeName="y"
                  values="350;780"
                  dur="3.8s"
                  repeatCount="indefinite"
                />
              )}
            </rect>
            <g transform="translate(888,656)">
              <circle
                r="34"
                fill="none"
                stroke="#fff"
                strokeWidth="2.2"
                strokeDasharray="10 6"
              />
              <line x1="-46" y1="0" x2="-24" y2="0" stroke="#fff" strokeWidth="2" />
              <line x1="24" y1="0" x2="46" y2="0" stroke="#fff" strokeWidth="2" />
              <line x1="0" y1="-46" x2="0" y2="-24" stroke="#fff" strokeWidth="2" />
              <line x1="0" y1="24" x2="0" y2="46" stroke="#fff" strokeWidth="2" />
              <path
                d="M28 -28 L88 -90 H306"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
              />
              <rect
                x="88"
                y="-124"
                width="244"
                height="34"
                rx="8"
                fill="#170a2cee"
                stroke="#ff9c42"
                strokeWidth="1.6"
              />
              <circle cx="104" cy="-107" r="4.5" fill="#ffe14a" />
              <text
                x="116"
                y="-102"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
              >
                ΔT +18.4°C · Cell hotspot
              </text>
            </g>
            <g transform="translate(1446,456)">
              <rect
                x="-12"
                y="-18"
                width="46"
                height="218"
                rx="9"
                fill="#0d071be8"
                stroke="#ffffff35"
                strokeWidth="1"
              />
              <text x="11" y="-2" textAnchor="middle" fill="#fff" fontSize="11">
                68°C
              </text>
              <rect
                x="4"
                y="8"
                width="14"
                height="164"
                rx="7"
                fill="url(#thermalBar)"
              />
              <text x="11" y="190" textAnchor="middle" fill="#c7b8e6" fontSize="11">
                22°C
              </text>
            </g>
          </g>
        )}

        {service === 4 && (
          <g>
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill={b.name === "J" ? "#c0a1ff" : "#549fff"}
                fillOpacity={b.name === "J" ? 0.18 : 0.08}
                stroke={b.name === "J" ? "#c0a1ff" : "#549fff"}
                strokeOpacity={b.name === "J" ? 0.95 : 0.4}
                strokeWidth={b.name === "J" ? 2.6 : 1.3}
              />
            ))}
            <circle cx="944" cy="656" r="48" fill="url(#thermalHot2)" />
            <g clipPath="url(#svcBlockJ)">
              <rect
                x="651"
                y="610"
                width="175"
                height="90"
                fill="#c0a1ff"
                fillOpacity=".24"
              />
            </g>
            <Flow
              d="M1115 496 Q990 480 944 656"
              color="#49e2c5"
              width={2.6}
            />
            <Flow
              d="M944 656 Q840 735 745 658"
              color="#ff7847"
              delay={-0.6}
              width={2.6}
            />
            <Flow
              d="M745 658 Q830 505 1300 676"
              color="#c0a1ff"
              delay={-1.2}
              width={2.6}
            />
            <Flow
              d="M1300 676 Q1375 560 1115 496"
              color="#549fff"
              delay={-1.8}
              width={2.2}
            />
            <g>
              {!reduced && (
                <animateMotion
                  dur="6s"
                  repeatCount="indefinite"
                  path={CONNECTED_DRONE_PATH}
                />
              )}
              <circle r="13" fill="#49e2c5" fillOpacity=".24" />
              <circle
                r="6"
                fill="#49e2c5"
                stroke="#fff"
                strokeWidth="2"
                filter="url(#glow)"
              />
            </g>
            {[
              [1115, 496, "#49e2c5", "1 · Aerial alert"],
              [944, 656, "#ff7847", "2 · Thermal pin"],
              [745, 658, "#ff6633", "3 · Field dispatch"],
              [1300, 676, "#c0a1ff", "4 · Portal synced"],
            ].map(([x, y, col, text]) => (
              <g
                key={String(text)}
                transform={`translate(${x as number},${y as number})`}
              >
                <circle r="11" fill={String(col)} fillOpacity=".26" />
                <circle
                  r="5.5"
                  fill={String(col)}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <rect
                  x="-70"
                  y="-40"
                  width="140"
                  height="27"
                  rx="8"
                  fill="#0e0f17f0"
                  stroke={String(col)}
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="-22"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12.5"
                  fontWeight="600"
                >
                  {text}
                </text>
              </g>
            ))}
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
        <div className="flex items-center gap-4">
          <span className="kicker">Proposed service offerings</span>
          <button
            className="outline loopBtn"
            onClick={() => setAuto(!auto)}
            aria-label={auto ? "Pause service loop" : "Play service loop"}
          >
            {auto ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
            {auto ? "Looping" : "Paused"}
          </button>
        </div>
      </Title>
      <div className="services">
        <div>
          <div className="kicker">Company admin · client access</div>
          <h2>Modular service layers</h2>
          {models.map((a, i) => {
            const Icon = serviceIcons[i];
            const active = service === i;
            return (
              <button
                className="serviceItem"
                key={a.name}
                style={theme(a.color)}
                aria-pressed={active}
                onClick={() => select(i)}
              >
                <Icon />
                {a.name}
                <span className="svcCheck">{active && <Check size={14} />}</span>
                {active && auto && !report && !reduced && (
                  <motion.i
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
            <Logo size={30} />
            Client Portal <span className="ml-auto">Simulated preview</span>
          </div>
          <div className="mockBody">
            <aside>
              <div className="navDim">
                <House size={17} />
                Overview
              </div>
              {models.map((item, i) => {
                const Icon = serviceIcons[i];
                return (
                  <button
                    key={item.name}
                    style={theme(item.color)}
                    className={service === i ? "highlight" : ""}
                    onClick={() => select(i)}
                  >
                    <Icon size={17} />
                    {item.name}
                  </button>
                );
              })}
            </aside>
            <motion.div
              key={service}
              initial={{ opacity: 0.35, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.32 }}
              className="preview"
            >
              <div className="flex items-center justify-between">
                <span className="kicker">Tupelo Solar</span>
                <small>
                  <CheckCheck size={15} /> Access enabled
                </small>
              </div>
              <div className="flex items-center gap-3 mt-1 mb-3">
                <ActiveIcon size={24} color={m.color} />
                <h2>{m.title}</h2>
              </div>
              <ServiceMapVisual service={service} reduced={!!reduced} />
              <button onClick={() => show(true)} className="assessment">
                <FileCheck2 />
                {m.label}
                <ArrowUpRight className="ml-auto" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      {report && (
        <Pop close={() => show(false)} label={m.label}>
          <div className="detail">
            <span className="kicker" style={{ color: m.color }}>
              Illustrative client report · Tupelo Solar
            </span>
            <h2>{m.label}</h2>
            <p>
              {
                [
                  "Crews log mowing, spraying, photos and safety checks offline. Once synced and signed, approved daily activity flows straight to the client view.",
                  "Block J shows 16 of 32 acres complete on the real site geometry. Supervisors and clients can search panel blocks, inverters and culverts in one view.",
                  "Autonomous drone surveys generate RGB and multispectral layers that flag vegetation encroachment along perimeter rows and wetlands.",
                  "A radiometric thermal layer surfaces potential cell hotspots with temperature delta callouts for qualified inspector review before dispatching work.",
                  "Connected Ops ties every layer together — drone alert, thermal pin, crew dispatch, updated block progress and approved client reporting in one closed loop.",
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

const coord = (x: number, y: number): L.LatLngTuple => [1411 - y, x];

function Geo({
  layer,
  step,
  focus,
  signal,
  showBoundary,
  showLabels,
  showAssets,
}: {
  layer: number;
  step: number;
  focus: number;
  signal: number;
  showBoundary: boolean;
  showLabels: boolean;
  showAssets: boolean;
}) {
  const box = useRef<HTMLDivElement>(null),
    mapRef = useRef<L.Map | null>(null);
  const reduced = useReducedMotion(),
    color = layers[layer].color;
  useEffect(() => {
    const map = L.map(box.current!, {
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
  }, [reduced]);
  useEffect(() => {
    const map = mapRef.current!;
    if (!map) return;
    const b = blocks[focus];
    const z = step >= 0 ? 1.15 : signal > 0 ? 0.95 : 0.3;
    const center = coord(b.x - 165 / 2 ** z, b.y + 12 / 2 ** z);
    if (reduced) map.setView(center, z, { animate: false });
    else map.flyTo(center, z, { duration: 0.72 });
  }, [focus, step >= 0, signal, reduced]);
  useEffect(() => {
    const map = mapRef.current!;
    if (!map) return;
    const group = L.layerGroup().addTo(map);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 2216 1411");
    const progW = step >= 4 ? 174.5 : 130.9;
    const blockPaths = showBoundary
      ? blocks
          .map(
            (b, i) =>
              '<path d="' +
              b.path +
              '" stroke="' +
              (focus === i ? color : "#ff6633") +
              '" stroke-opacity="' +
              (focus === i ? 1 : 0.62) +
              '" stroke-width="' +
              (focus === i ? 2.8 : 1.4) +
              '" fill="' +
              (focus === i ? "url(#hatch)" : color) +
              '" fill-opacity="' +
              (focus === i ? 0.95 : 0.08) +
              '"/>',
          )
          .join("")
      : "";
    const progressFill =
      focus === 9 && layer !== 2
        ? '<g clip-path="url(#blockJClip)"><rect x="651" y="611" width="' +
          progW +
          '" height="88" fill="' +
          color +
          '" opacity=".42"/></g>'
        : "";
    const assetsSvg = showAssets
      ? INVERTERS.map(
          ([x, y]) =>
            '<rect x="' +
            (x - 6) +
            '" y="' +
            (y - 6) +
            '" width="12" height="12" rx="2" fill="#ffd24a" stroke="#111" stroke-width="1.5"/>',
        ).join("") +
        CULVERTS.map(
          ([x, y]) =>
            '<circle cx="' +
            x +
            '" cy="' +
            y +
            '" r="6" fill="#2cd4ff" stroke="#08101b" stroke-width="1.5"/>',
        ).join("") +
        OBSERVATIONS.map(
          ([x, y, c]) =>
            '<circle cx="' +
            x +
            '" cy="' +
            y +
            '" r="11" fill="' +
            c +
            '" fill-opacity=".28"/><circle cx="' +
            x +
            '" cy="' +
            y +
            '" r="5.5" fill="' +
            c +
            '" stroke="#fff" stroke-width="1.8"/>',
        ).join("")
      : "";
    const aerialSvg =
      (layer === 2 || step === 0 || step === 1) && focus === 9
        ? '<path d="M664 556H978V596H664V637H978V677H664V718H978V758H664" fill="none" stroke="#96fff1" stroke-width="2" stroke-dasharray="7 5" class="surveyline"/><ellipse cx="909" cy="656" rx="48" ry="30" fill="#ff983358" stroke="#ffaf65" stroke-width="2" stroke-dasharray="4 3"/>'
        : "";
    svg.innerHTML =
      '<defs><clipPath id="blockJClip"><path d="' +
      blocks[9].path +
      '"/></clipPath><pattern id="hatch" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(35)"><rect width="9" height="9" fill="' +
      color +
      '" opacity=".22"/><path d="M1 0V9" stroke="' +
      color +
      '" stroke-width="2.2" opacity=".62"/></pattern></defs>' +
      blockPaths +
      progressFill +
      assetsSvg +
      aerialSvg;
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
    if (showLabels) {
      blocks.forEach((b, i) => {
        if (i !== focus && ![11, 14].includes(i))
          label(b.x, b.y, "<span>" + b.name + "</span>", "blockLabel");
      });
    }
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
          (step === 3 ? "+4 ac logged" : step === 5 ? "Signed report" : "Crew log") +
          "</span>",
        "mapCrew",
      );
    if ((layer === 2 || step === 0) && focus === 9)
      label(915, 642, "<span>Overgrowth alert</span>", "mapCrew");
    return () => {
      group.remove();
    };
  }, [layer, focus, step, showBoundary, showLabels, showAssets, color]);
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

function StepSurfaceCard({ step }: { step: number }) {
  const meta = [
    { app: "Aerial Survey", badge: "Overgrowth alert", color: "#49e2c5", icon: Drone },
    { app: "Management Dashboard", badge: "Review & assign", color: "#549fff", icon: Monitor },
    { app: "Mobile Field App", badge: "Dispatched", color: "#ff6633", icon: Smartphone },
    { app: "Mobile Field App", badge: "Daily Metrics", color: "#ff6633", icon: HardHat },
    { app: "Spatial Map Engine", badge: "Synced", color: "#549fff", icon: MapIcon },
    { app: "Management Dashboard", badge: "Approved", color: "#49e2c5", icon: FileCheck2 },
    { app: "Client Portal", badge: "Published", color: "#49e2c5", icon: PanelsTopLeft },
  ][step];
  const Icon = meta.icon;
  return (
    <motion.div
      className="surfaceCard"
      key={step}
      style={theme(meta.color)}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="surfaceHead">
        <Icon size={15} />
        <span>{meta.app}</span>
        <b>{meta.badge}</b>
      </div>
      {step === 0 && (
        <div className="surfaceBody">
          <strong>Block J · Vegetation Flag</strong>
          <small>Drone RGB + multispectral pass detected overgrowth along east row.</small>
          <div className="surfaceTagRow">
            <i>East perimeter</i>
            <i>Ready for review</i>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="surfaceBody">
          <strong>Supervisor Queue · Tupelo</strong>
          <div className="surfaceKV">
            <span>Issue</span>
            <b>Block J overgrowth</b>
          </div>
          <div className="surfaceKV">
            <span>Action</span>
            <b style={{ color: "#ff8c61" }}>Assign → Crew A</b>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="surfaceBody">
          <div className="miniAppPill">Tupelo Solar Site</div>
          <strong>Block J · Work Order</strong>
          <small>Target pin sent to offline mobile map · 32 ac total block.</small>
        </div>
      )}
      {step === 3 && (
        <div className="surfaceBody">
          <strong>Submitted metrics · Dec 26</strong>
          <div className="surfaceMetrics">
            <div>
              <b>+4 ac</b>
              <small>Mowed</small>
            </div>
            <div>
              <b>1 photo</b>
              <small>GPS tagged</small>
            </div>
          </div>
        </div>
      )}
      {step === 4 && (
        <div className="surfaceBody">
          <strong>Block J Coverage Updated</strong>
          <div className="surfaceKV">
            <span>Progress</span>
            <b>12 → 16 / 32 ac (50%)</b>
          </div>
          <div className="surfaceProg">
            <i style={{ width: "50%" }} />
          </div>
        </div>
      )}
      {step === 5 && (
        <div className="surfaceBody">
          <strong>Evidence Checklist</strong>
          <div className="surfaceChecks">
            <span>
              <Check size={12} /> GPS match
            </span>
            <span>
              <Check size={12} /> Field photo
            </span>
            <span>
              <Check size={12} /> Signed PDF
            </span>
          </div>
        </div>
      )}
      {step === 6 && (
        <div className="surfaceBody">
          <strong>Tupelo Solar · Block J</strong>
          <small>Approved field report &amp; updated map coverage now live for client.</small>
          <div className="surfaceTagRow">
            <i className="green">Visible in portal</i>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function Intelligence() {
  const [layer, setLayer] = useState(1),
    [step, setStep] = useState(-1),
    [playing, play] = useState(false),
    [focus, setFocus] = useState(9),
    [signal, tick] = useState(0),
    [gallery, show] = useState(false),
    [showBoundary, setBoundary] = useState(true),
    [showLabels, setLabels] = useState(true),
    [showAssets, setAssets] = useState(true);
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
      <Geo
        layer={layer}
        step={step}
        focus={focus}
        signal={signal}
        showBoundary={showBoundary}
        showLabels={showLabels}
        showAssets={showAssets}
      />
      <div className="vignette" />
      {step >= 0 && <StepSurfaceCard step={step} />}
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
        <MapPin size={18} />
        Tupelo Solar · 337 ac <span>/</span>
        <label>
          <Search size={16} />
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
          <ChevronDown size={15} />
        </label>
      </div>
      <div className="mapToggles">
        <button
          aria-pressed={showBoundary}
          onClick={() => setBoundary(!showBoundary)}
        >
          <i style={{ background: "#ff6633" }} />
          Boundary
        </button>
        <button aria-pressed={showLabels} onClick={() => setLabels(!showLabels)}>
          <i style={{ background: "#549fff" }} />
          Labels
        </button>
        <button aria-pressed={showAssets} onClick={() => setAssets(!showAssets)}>
          <i style={{ background: "#ffd24a" }} />
          Assets
        </button>
      </div>
      <div className="mapLegend">
        <span>
          <i style={{ background: "#ff6633" }} /> Panel block
        </span>
        <span>
          <i className="sq" style={{ background: "#ffd24a" }} /> Inverter
        </span>
        <span>
          <i style={{ background: "#2cd4ff" }} /> Culvert
        </span>
        <span>
          <i style={{ background: "#ffaa33" }} /> Observation
        </span>
        <span>
          <i style={{ background: "#49e2c5" }} /> Survey
        </span>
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

function Roadmap() {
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
    </div>
  );
}

function App() {
  const [slide, setSlide] = useState(0),
    [overview, setOverview] = useState(false),
    [speaker, setSpeaker] = useState(false),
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
    if (i === 0) setSpeaker(false);
  }
  function next() {
    if (slide < 5) go(slide + 1);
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
                <Intelligence />,
                <Roadmap />,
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
            {chapters[slide]}
          </div>
          <div className="ml-auto flex gap-2">
            <Tool
              label="Slide overview (O)"
              onClick={() => setOverview(!overview)}
              active={overview}
            >
              <LayoutGrid />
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
            <Tool
              label="Presenter notes (N)"
              active={speaker}
              onClick={() => setSpeaker(!speaker)}
              className="footerSubtle"
            >
              <NotebookText />
            </Tool>
            <Tool
              label="Keyboard shortcuts (?)"
              onClick={() => setHelp(true)}
              className="footerSubtle"
            >
              <span className="help">?</span>
            </Tool>
            <Tool label="Previous" onClick={prev} disabled={slide === 0}>
              <ArrowLeft />
            </Tool>
            <Tool label="Next" onClick={next} disabled={slide === 5}>
              <ArrowRight />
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
                ["←   →", "Previous / next slide"],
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
