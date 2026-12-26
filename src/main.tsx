import React, {
  useEffect,
  useLayoutEffect,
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
  HardHat,
  Flame,
  UserRoundCog,
  ChartNoAxesCombined,
  Printer,
  RotateCcw,
  Flag,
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
  closing,
} = data;

const TOTAL_SLIDES = titles.length;
const media: Record<string, string> = (window as any).media || {};
const pictures = ["app", "dashboard", "client", "map"].map((folder) =>
  Object.keys(media)
    .filter((f) => f.startsWith(folder + "/"))
    .sort()
    .map((f) => media[f]),
);

const fmt = (i: number) => String(i).padStart(2, "0");
const theme = (col: string) => ({ "--accent": col }) as CSSProperties;
const iconSet = [Smartphone, Monitor, PanelsTopLeft];
const serviceIcons = [HardHat, MapIcon, Drone, Flame];
const appColors = ["#ff6b35", "#5ea8ff", "#48e8cb"];
const serviceColorByChip: Record<string, string> = {
  "Field Ops": "#ff6b35",
  Spatial: "#5ea8ff",
  Aerial: "#48e8cb",
  Thermal: "#c084fc",
};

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

const PAUSED_STORAGE_KEY = "uv-deck-loop-paused";

function readInitialHashSlide(): number {
  try {
    const match = window.location.hash.match(/^#0?([1-9]\d*)$/);
    if (!match) return 0;
    const n = Number(match[1]);
    if (!Number.isFinite(n)) return 0;
    return Math.min(Math.max(n - 1, 0), TOTAL_SLIDES - 1);
  } catch {
    return 0;
  }
}

function readInitialPaused(): boolean {
  try {
    return window.localStorage.getItem(PAUSED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getViewportState() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const compact = w < 960;
  const scale = compact ? 1 : Math.min(w / 1600, h / 900);
  return { compact, scale };
}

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
      type="button"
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
  className = "",
}: {
  close: () => void;
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={className}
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
        transition={{ duration: 0.2 }}
      >
        <div className="popClose">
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
  color = "#ff6b35",
  delay = 0,
  width = 1.6,
  staticMode = false,
}: {
  d: string;
  color?: string;
  delay?: number;
  width?: number;
  staticMode?: boolean;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity=".36"
        strokeWidth={width}
      />
      {!staticMode && (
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
      )}
    </>
  );
}

function Hero({
  onExplore,
  idPrefix = "",
  printMode = false,
}: {
  onExplore?: () => void;
  idPrefix?: string;
  printMode?: boolean;
}) {
  const reduced = useReducedMotion() || printMode;
  const pings = [
    { x: 902, y: 558, c: "#7fc0ff", delay: "0s", dur: "5.2s" },
    { x: 1184, y: 454, c: "#ff9b66", delay: "-1.9s", dur: "4.8s" },
    { x: 1094, y: 716, c: "#62f0d5", delay: "-3.4s", dur: "5.8s" },
    { x: 1368, y: 368, c: "#d8b4fe", delay: "-0.8s", dur: "6.2s" },
  ];
  const glowId = idPrefix + "heroLineGlow";
  return (
    <div className="hero">
      <img
        className="heroBg"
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
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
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
              fillOpacity={reduced ? 0.65 : 0.9}
              filter={`url(#${glowId})`}
            />
          </g>
        ))}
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
        <div className="heroPillars">
          {models.map((m, i) => {
            const I = serviceIcons[i];
            return (
              <div key={m.name} className="capability" style={theme(m.color)}>
                <I color={m.color} size={20} />
                <span>{m.name}</span>
              </div>
            );
          })}
        </div>
        {!printMode && onExplore && (
          <button type="button" className="heroCue" onClick={onExplore}>
            <span>Press</span>
            <kbd>→</kbd>
            <span>or explore</span>
            <ArrowRight size={15} />
          </button>
        )}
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
  const [index, set] = useState(start);
  const names = group === 3 ? mapShots : apps[group].screens;
  const siteLabel = group === 3 ? "Tupelo Solar" : apps[group].site;
  const titleLabel = group === 3 ? "Tupelo Map Prototype" : apps[group].name;
  const move = (n: number) =>
    set((x) => (x + n + names.length) % names.length);

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  return (
    <Pop close={close} label={titleLabel + " screenshots"}>
      <div className="gallery">
        <div className="galleryHead">
          <div>
            <h2>{titleLabel}</h2>
            <span className="gallerySite">Example site · {siteLabel}</span>
          </div>
          <span className="galleryCounter" aria-live="polite">
            {index + 1} / {names.length}
          </span>
        </div>
        <div className="galleryStage">
          <Tool label="Previous screen" onClick={() => move(-1)}>
            <ChevronLeft />
          </Tool>
          <img src={pictures[group][index]} alt={names[index]} />
          <Tool label="Next screen" onClick={() => move(1)}>
            <ChevronRight />
          </Tool>
        </div>
        <div className="galleryTabs">
          {names.map((n, i) => (
            <button
              type="button"
              key={n}
              className={i === index ? "active" : ""}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              {n}
            </button>
          ))}
        </div>
        <p className="galleryHint">
          <kbd>←</kbd> <kbd>→</kbd> to browse screens · <kbd>Esc</kbd> to close
        </p>
      </div>
    </Pop>
  );
}

function Laptop({
  src,
  alt,
  caption,
  badge,
  className = "",
  onClick,
}: {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={"Open " + alt + " gallery"}
      className={"laptopFrame " + className}
      onClick={onClick}
    >
      <div className="laptopLid">
        <span className="laptopCam" aria-hidden="true" />
        <div className="laptopViewport">
          <img src={src} alt={alt} />
          <span className="laptopShade" aria-hidden="true" />
        </div>
      </div>
      <div className="laptopBase" aria-hidden="true" />
      {(caption || badge) && (
        <span className="deviceCaption">
          {caption}
          {badge && <em className="deviceBadge">{badge}</em>}
        </span>
      )}
    </button>
  );
}

function Product({ printMode = false }: { printMode?: boolean }) {
  const [app, setApp] = useState(0);
  const [galleryGroup, setGalleryGroup] = useState(-1);
  const activeApp = apps[app];
  const staticMode = printMode;

  return (
    <div className="page built">
      <Title i={1} />
      <p className="subtitle">
        Field crews, managers and clients already work together in one shared
        system. Sample screenshots span real demo sites across each app.
      </p>
      <div className="ecosystem">
        <svg viewBox="0 0 1456 505" className="ecoLines" aria-hidden="true">
          <Flow
            d="M356 142 C386 142, 386 252, 416 252"
            color={appColors[0]}
            staticMode={staticMode}
          />
          <Flow
            d="M356 252 L416 252"
            color={appColors[1]}
            delay={-0.5}
            staticMode={staticMode}
          />
          <Flow
            d="M356 362 C386 362, 386 252, 416 252"
            color={appColors[2]}
            delay={-1.3}
            staticMode={staticMode}
          />
          <Flow
            d={app === 0 ? "M516 252 L592 252" : "M516 252 L680 252"}
            color={appColors[app]}
            staticMode={staticMode}
          />
        </svg>
        <div className="appList">
          {apps.map((a, i) => {
            const I = iconSet[i];
            return (
              <button
                type="button"
                key={a.name}
                aria-pressed={app === i}
                style={theme(appColors[i])}
                onClick={() => setApp(i)}
              >
                <I size={26} />
                <span className="appCardBody">
                  <strong>{a.name}</strong>
                  <small>{a.sub}</small>
                  <span className="appCardMeta">
                    <span className="appCardSite">{a.shortSite}</span>
                    {!printMode && (
                      <em className="screenCountBadge">
                        View {a.screens.length} screens ↗
                      </em>
                    )}
                  </span>
                </span>
                <ChevronRight className="appChevron" />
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
          initial={staticMode ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
        >
          {!printMode && (
            <button
              type="button"
              className="viewScreensPill"
              style={theme(appColors[app])}
              onClick={() => setGalleryGroup(app)}
            >
              <span>
                {activeApp.name} · {activeApp.site}
              </span>
              <strong>View {activeApp.screens.length} screens ↗</strong>
            </button>
          )}
          {app === 0 ? (
            <div className="trioStage">
              <Laptop
                src={pictures[1][0]}
                alt="Dashboard activity"
                caption="Dashboard"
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
                type="button"
                aria-label="Open Mobile App gallery"
                className="phoneFrame centerPhone"
                onClick={() => setGalleryGroup(0)}
              >
                <span className="phoneShell">
                  <img src={pictures[0][0]} alt="Daily field hub" />
                  <span className="phoneClipMask" aria-hidden="true" />
                </span>
                <span className="deviceCaption phoneCaption">Mobile App</span>
              </button>
            </div>
          ) : (
            <Laptop
              src={pictures[app][0]}
              alt={activeApp.screens[0]}
              caption={activeApp.name}
              badge={activeApp.site}
              className="soloLaptop"
              onClick={() => setGalleryGroup(app)}
            />
          )}
        </motion.div>
      </div>
      {!printMode && galleryGroup !== -1 && (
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
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Architecture({ printMode = false }: { printMode?: boolean }) {
  const reduced = useReducedMotion() || printMode;
  const [selectedTenant, setSelectedTenant] = useState<number | null>(null);
  const [admin, setAdmin] = useState(false);
  const gap = 460;
  const positions = [728 - gap, 728, 728 + gap];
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
      color: "#c084fc",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.6" y="4" width="14.8" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="13" cy="6.5" r="1.6" fill="currentColor" />
          <rect x="2.6" y="11" width="14.8" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.55" strokeOpacity=".75" />
          <circle cx="6.8" cy="13.5" r="1.6" fill="currentColor" fillOpacity=".75" />
        </svg>
      ),
    },
  ];

  const activeTenant =
    selectedTenant !== null ? companies[selectedTenant] : null;

  return (
    <div className="page arch">
      <Title i={2} />
      <p className="subtitle">
        A multi-tenant SaaS platform where each company manages its own teams,
        projects and data while sharing the same technology.
      </p>

      <div className="saasCanvas">
        <svg className="archLines" viewBox="0 0 1456 438" aria-hidden="true">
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
              staticMode={!!reduced}
            />
          ))}
        </svg>

        <button
          type="button"
          className="rootNode"
          onClick={() => setAdmin(true)}
        >
          <Logo size={44} />
          <div className="rootText">
            <div className="rootTitle">Utility Vision</div>
            <small>Super Admin</small>
          </div>
          <span className="rootCue">
            View controls <ArrowUpRight size={14} />
          </span>
        </button>

        <div className="tenantGrid">
          {positions.map((x, i) => {
            const a = companies[i];
            return (
              <motion.button
                type="button"
                key={a.name}
                className="tenantCard chosen"
                style={{ ...theme(a.color), width: 418, left: x }}
                initial={reduced ? false : { y: -10, opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedTenant(i)}
                aria-label={`Preview ${a.name} tenant configuration`}
              >
                <div className="tenantTop">
                  <span className="brandicon">{a.code}</span>
                  <div className="tenantHeading">
                    <strong>{a.name}</strong>
                    <small>{a.tier}</small>
                  </div>
                  <span className="lockChip" aria-hidden="true">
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
                        <i
                          key={s}
                          className="svcChip"
                          style={theme(serviceColorByChip[s] || a.color)}
                        >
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
                  <span>{a.storage}</span>
                  <span className="tenantInspect">
                    Preview <ArrowUpRight size={13} />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="archPillars">
        {pillars.map((p) => (
          <div key={p.title} className="pillarCard" style={theme(p.color)}>
            <div className="pillarIcon">{p.icon}</div>
            <div className="pillarText">
              <strong>{p.title}</strong>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {!printMode && admin && (
        <Pop label="Super Admin controls" close={() => setAdmin(false)}>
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

      {!printMode && activeTenant && (
        <Pop
          label={activeTenant.name + " tenant preview"}
          close={() => setSelectedTenant(null)}
        >
          <div className="tenantModal" style={theme(activeTenant.color)}>
            <div className="tenantModalHead">
              <span className="brandicon">{activeTenant.code}</span>
              <div>
                <span className="kicker">
                  {activeTenant.tier} · Illustrative preview
                </span>
                <h2>{activeTenant.name}</h2>
              </div>
            </div>

            <div className="tenantModalSection">
              <h3>Enabled modules</h3>
              <div className="chipRow">
                {activeTenant.services.map((s) => (
                  <i
                    key={s}
                    className="svcChip svcChipLg"
                    style={theme(serviceColorByChip[s] || activeTenant.color)}
                  >
                    {s}
                  </i>
                ))}
              </div>
              <p className="tenantModalControls">{activeTenant.controls}</p>
            </div>

            <div className="tenantModalSection">
              <h3>Role matrix</h3>
              <table className="roleTable">
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Mobile</th>
                    <th>Dashboard</th>
                    <th>Portal</th>
                  </tr>
                </thead>
                <tbody>
                  {activeTenant.roleMatrix.map((row) => (
                    <tr key={row.role}>
                      <td>{row.role}</td>
                      <td>{row.mobile}</td>
                      <td>{row.dashboard}</td>
                      <td>{row.portal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="tenantModalSection">
              <h3>Isolated schema example</h3>
              <div className="schemaBox">
                <div className="schemaHead">
                  <LockKeyhole size={14} />
                  <span>{activeTenant.schema}.*</span>
                  <em>Illustrative · Scoped access</em>
                </div>
                <div className="schemaTables">
                  {activeTenant.sampleTables.map((tbl) => (
                    <code key={tbl}>{tbl}</code>
                  ))}
                </div>
                <p>
                  {activeTenant.storage}. Queries and media paths are scoped to
                  this tenant boundary.
                </p>
              </div>
            </div>
          </div>
        </Pop>
      )}
    </div>
  );
}

const PREVIEW_BLOCKS = [
  { name: "Q", acres: "31 ac", x: 823, y: 465, w: 92, p: blocks[16].path },
  { name: "P", acres: "18 ac", x: 814, y: 542, w: 92, p: blocks[15].path },
  { name: "J", acres: "16/32 ac", x: 825, y: 654, w: 118, p: blocks[9].path },
  { name: "I", acres: "31 ac", x: 826, y: 749, w: 92, p: blocks[8].path },
  { name: "K", acres: "9 ac", x: 1090, y: 594, w: 86, p: blocks[10].path },
  { name: "M", acres: "21 ac", x: 1216, y: 696, w: 92, p: blocks[12].path },
  { name: "N", acres: "16 ac", x: 1372, y: 592, w: 92, p: blocks[13].path },
];

const FLIGHT_PATH = "M665 456 H978 V544 H665 V648 H986 V748 H665";
const CREW_ROUTE_PATH = "M664 756 L664 654 L826 654";

function ServiceMapVisual({
  service,
  reduced,
  idPrefix = "",
}: {
  service: number;
  reduced: boolean;
  idPrefix?: string;
}) {
  const m = models[service];
  const ActiveIcon = serviceIcons[service];
  const id = (name: string) => idPrefix + name;

  return (
    <div className={"serviceMap svcLayer" + service}>
      <svg
        viewBox="580 356 960 492"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-label={m.badge + " simulated overlay preview"}
      >
        <defs>
          <clipPath id={id("svcBlockJ")}>
            <path d={blocks[9].path} />
          </clipPath>
          <clipPath id={id("svcArrayAll")}>
            {PREVIEW_BLOCKS.map((b) => (
              <path key={b.name} d={b.p} />
            ))}
          </clipPath>
          <pattern
            id={id("svcHatchBlue")}
            patternUnits="userSpaceOnUse"
            width="10"
            height="10"
            patternTransform="rotate(35)"
          >
            <rect width="10" height="10" fill="#5ea8ff" fillOpacity=".16" />
            <path
              d="M0 0V10"
              stroke="#5ea8ff"
              strokeWidth="2.4"
              strokeOpacity=".55"
            />
          </pattern>
          <pattern
            id={id("svcHatchOrange")}
            patternUnits="userSpaceOnUse"
            width="12"
            height="12"
            patternTransform="rotate(-35)"
          >
            <rect width="12" height="12" fill="#ff6b35" fillOpacity=".22" />
            <path
              d="M0 0V12"
              stroke="#ff8a5c"
              strokeWidth="3"
              strokeOpacity=".62"
            />
          </pattern>
          <pattern
            id={id("svcGrid")}
            width="42"
            height="42"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M42 0H0V42"
              fill="none"
              stroke="#48e8cb"
              strokeOpacity=".22"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id={id("thermalHot1")}>
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="18%" stopColor="#ffe14a" />
            <stop offset="44%" stopColor="#ff5b1f" />
            <stop offset="72%" stopColor="#b91678" stopOpacity=".75" />
            <stop offset="100%" stopColor="#280b6e" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id("thermalHot2")}>
            <stop offset="0%" stopColor="#ffd94a" />
            <stop offset="35%" stopColor="#ff5e28" stopOpacity=".85" />
            <stop offset="72%" stopColor="#941879" stopOpacity=".55" />
            <stop offset="100%" stopColor="#280b6e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("thermalBar")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="25%" stopColor="#ffcb2f" />
            <stop offset="55%" stopColor="#ff4d24" />
            <stop offset="80%" stopColor="#7b1480" />
            <stop offset="100%" stopColor="#170b47" />
          </linearGradient>
          <linearGradient id={id("scanSweep")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5ea8ff" stopOpacity="0" />
            <stop offset="75%" stopColor="#5ea8ff" stopOpacity=".18" />
            <stop offset="100%" stopColor="#a7d2ff" stopOpacity=".85" />
          </linearGradient>
          <linearGradient id={id("thermSweep")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0" />
            <stop offset="80%" stopColor="#a855f7" stopOpacity=".24" />
            <stop offset="100%" stopColor="#ffe17d" stopOpacity=".9" />
          </linearGradient>
          <filter id={id("flirMap")} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.28 0.35 0.08 0 0.08
                      0.06 0.14 0.18 0 0.02
                      0.32 0.20 0.55 0 0.22
                      0    0    0    1 0"
            />
          </filter>
          <filter id={id("glow")}>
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
          filter={service === 3 ? `url(#${id("flirMap")})` : undefined}
          opacity={service === 3 ? 0.92 : 0.86}
        />
        <rect
          x="580"
          y="356"
          width="960"
          height="492"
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
                fill={b.name === "J" ? "#ff6b35" : "#ffffff"}
                fillOpacity={b.name === "J" ? 0.14 : 0.03}
                stroke={b.name === "J" ? "#ff7a49" : "#ffffff"}
                strokeOpacity={b.name === "J" ? 0.92 : 0.25}
                strokeWidth={b.name === "J" ? 2.4 : 1.1}
              />
            ))}
            <g clipPath={`url(#${id("svcBlockJ")})`}>
              <rect
                x="651"
                y="611"
                width="175"
                height="88"
                fill={`url(#${id("svcHatchOrange")})`}
              >
                {!reduced && (
                  <animate
                    attributeName="width"
                    values="0;175;175;0"
                    keyTimes="0;0.58;0.9;1"
                    dur="6.5s"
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
            {!reduced && (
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
            )}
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
              <circle r="13" fill="#ff6b35" fillOpacity=".24" />
              <circle
                r="6.5"
                fill="#ff6b35"
                stroke="#fff"
                strokeWidth="2.2"
                filter={`url(#${id("glow")})`}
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
                x="-96"
                y="-76"
                width="192"
                height="36"
                rx="9"
                fill="#0d1016f2"
                stroke="#ff7a49"
                strokeWidth="1.4"
              />
              <circle cx="-78" cy="-58" r="4.2" fill="#ff7a49" />
              <text
                x="-65"
                y="-53"
                fill="#ffffff"
                fontSize="14.5"
                fontWeight="600"
              >
                Crew A · +4 ac logged
              </text>
            </g>
            <g transform="translate(1214,678)">
              <circle r="11" fill="#48e8cb" fillOpacity=".2" />
              <circle r="5.5" fill="#48e8cb" stroke="#fff" strokeWidth="2" />
              <rect
                x="14"
                y="-18"
                width="162"
                height="36"
                rx="9"
                fill="#0d1016f2"
                stroke="#48e8cb70"
                strokeWidth="1.3"
              />
              <text
                x="95"
                y="5"
                textAnchor="middle"
                fill="#e6fdf7"
                fontSize="14.5"
                fontWeight="600"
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
                  fill={b.name === "J" ? `url(#${id("svcHatchBlue")})` : "#5ea8ff"}
                  fillOpacity={b.name === "J" ? 1 : 0.14}
                  stroke={b.name === "J" ? "#91c4ff" : "#5ea8ff"}
                  strokeOpacity={b.name === "J" ? 1 : 0.78}
                  strokeWidth={b.name === "J" ? 3 : 1.7}
                />
                <rect
                  x={b.x - b.w / 2}
                  y={b.y - 16}
                  width={b.w}
                  height="32"
                  rx="7"
                  fill="#08101bec"
                  stroke={b.name === "J" ? "#77b5ff" : "#5ea8ff70"}
                  strokeWidth="1.3"
                />
                <text
                  x={b.x}
                  y={b.y + 5}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="14.5"
                  fontWeight="600"
                >
                  {b.name} · {b.acres}
                </text>
              </g>
            ))}
            {INVERTERS.filter(([x, y]) => y > 410 && y < 820 && x > 620).map(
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
            {CULVERTS.filter(([x, y]) => y > 410 && y < 820 && x > 620).map(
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
              x="580"
              y="356"
              width="120"
              height="492"
              fill={`url(#${id("scanSweep")})`}
            >
              {!reduced && (
                <animate
                  attributeName="x"
                  values="500;1480"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              )}
            </rect>
            <g transform="translate(1224,374)">
              <rect
                width="298"
                height="36"
                rx="9"
                fill="#09121ee6"
                stroke="#5ea8ff85"
                strokeWidth="1.3"
              />
              <text
                x="149"
                y="23"
                textAnchor="middle"
                fill="#d4e8ff"
                fontSize="14.5"
                fontWeight="600"
              >
                337 ac · 19 blocks · Demo overlay
              </text>
            </g>
          </g>
        )}

        {service === 2 && (
          <g>
            <rect
              x="580"
              y="356"
              width="960"
              height="492"
              fill={`url(#${id("svcGrid")})`}
            />
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill="#48e8cb"
                fillOpacity=".09"
                stroke="#48e8cb"
                strokeOpacity=".62"
                strokeWidth="1.6"
              />
            ))}
            <path
              d="M998 548 C1035 516 1140 512 1175 552 C1195 578 1172 640 1135 658 C1088 674 1018 652 998 612 Z"
              fill="#48e8cb"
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
              [665, 456],
              [978, 456],
              [978, 544],
              [665, 544],
              [665, 648],
              [986, 648],
              [986, 748],
              [665, 748],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#fff"
                stroke="#48e8cb"
                strokeWidth="2"
              />
            ))}
            <g transform={reduced ? "translate(822,544)" : undefined}>
              {!reduced && (
                <animateMotion
                  dur="9s"
                  repeatCount="indefinite"
                  rotate="auto"
                  path={FLIGHT_PATH}
                />
              )}
              <line
                x1="-11"
                y1="-11"
                x2="11"
                y2="11"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <line
                x1="11"
                y1="-11"
                x2="-11"
                y2="11"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {[
                [-11, -11],
                [11, -11],
                [-11, 11],
                [11, 11],
              ].map(([rx, ry], i) => (
                <circle
                  key={i}
                  cx={rx}
                  cy={ry}
                  r="5.5"
                  fill="#0b0d1266"
                  stroke="#ffffff"
                  strokeWidth="1.4"
                />
              ))}
              <rect
                x="-4.5"
                y="-6.5"
                width="9"
                height="13"
                rx="3"
                fill="#ffffff"
              />
              <circle cx="0" cy="-2.5" r="1.8" fill="#111318" />
            </g>
            <path
              d="M1132 548 L1190 480 H1214"
              fill="none"
              stroke="#76ffe4"
              strokeWidth="1.8"
            />
            <rect
              x="1214"
              y="462"
              width="214"
              height="36"
              rx="9"
              fill="#071a18f0"
              stroke="#48e8cb"
              strokeWidth="1.4"
            />
            <text
              x="1321"
              y="485"
              textAnchor="middle"
              fill="#d8fff6"
              fontSize="14.5"
              fontWeight="600"
            >
              Overgrowth area · Review
            </text>
          </g>
        )}

        {service === 3 && (
          <g>
            <g clipPath={`url(#${id("svcArrayAll")})`} opacity=".4">
              <rect x="580" y="356" width="960" height="492" fill="#5e158a" />
            </g>
            {PREVIEW_BLOCKS.map((b) => (
              <path
                key={b.name}
                d={b.p}
                fill="none"
                stroke="#c084fc"
                strokeOpacity=".48"
                strokeWidth="1.3"
              />
            ))}
            <g>
              <circle cx="888" cy="656" r="82" fill={`url(#${id("thermalHot1")})`}>
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="74;92;74"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="776" cy="542" r="52" fill={`url(#${id("thermalHot2")})`}>
                {!reduced && (
                  <animate
                    attributeName="r"
                    values="46;58;46"
                    dur="3.4s"
                    repeatCount="indefinite"
                  />
                )}
              </circle>
              <circle cx="1222" cy="706" r="50" fill={`url(#${id("thermalHot2")})`} />
              <circle cx="944" cy="468" r="34" fill={`url(#${id("thermalHot2")})`} />
            </g>
            <rect
              x="580"
              y="356"
              width="960"
              height="58"
              fill={`url(#${id("thermSweep")})`}
            >
              {!reduced && (
                <animate
                  attributeName="y"
                  values="320;850"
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
                d="M26 -26 L86 -88 H102"
                fill="none"
                stroke="#fff"
                strokeWidth="1.9"
              />
              <rect
                x="102"
                y="-124"
                width="228"
                height="36"
                rx="9"
                fill="#170a2cf4"
                stroke="#c084fc"
                strokeWidth="1.5"
              />
              <circle cx="120" cy="-106" r="4.4" fill="#ffe14a" />
              <text
                x="133"
                y="-101"
                fill="#ffffff"
                fontSize="14.5"
                fontWeight="600"
              >
                ΔT +18.4°C · Cell hotspot
              </text>
            </g>
            <g transform="translate(1466,488)">
              <rect
                x="-16"
                y="-28"
                width="60"
                height="282"
                rx="11"
                fill="#0d071beb"
                stroke="#c084fc55"
                strokeWidth="1.2"
              />
              <text
                x="14"
                y="-7"
                textAnchor="middle"
                fill="#fff"
                fontSize="14"
                fontWeight="650"
              >
                68°C
              </text>
              <rect
                x="7"
                y="6"
                width="14"
                height="210"
                rx="7"
                fill={`url(#${id("thermalBar")})`}
              />
              <text
                x="14"
                y="241"
                textAnchor="middle"
                fill="#e9d5ff"
                fontSize="14"
                fontWeight="600"
              >
                22°C
              </text>
            </g>
          </g>
        )}
      </svg>
      <div className="mapHudTitle">
        <ActiveIcon size={16} color={m.color} />
        <span>{m.title}</span>
      </div>
      <b>
        <span className="svcBadgeDot" style={{ background: m.color }} />
        {m.badge}
      </b>
      {service === 1 && (
        <div className="mapHudLegend">
          <span>
            <i className="legInv" /> Inverter
          </span>
          <span>
            <i className="legCul" /> Culvert
          </span>
        </div>
      )}
    </div>
  );
}

function Commercial({
  loopPaused,
  onToggleLoop,
  idPrefix = "",
  printMode = false,
}: {
  loopPaused: boolean;
  onToggleLoop: () => void;
  idPrefix?: string;
  printMode?: boolean;
}) {
  const reduced = useReducedMotion() || printMode;
  const [service, select] = useState(0);
  const auto = !loopPaused && !reduced;
  const m = models[service];

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => select((s) => (s + 1) % models.length), 6500);
    return () => clearTimeout(id);
  }, [service, auto]);

  return (
    <div className="page revenue" style={theme(m.color)}>
      <Title i={3} />
      <p className="subtitle">
        Each service can be offered independently or bundled to match what a
        client needs.
      </p>
      <div className="services">
        <div className="servicesNav">
          <div className="kicker">Available modules</div>
          <div className="servicesHeadRow">
            <h2>Explore services</h2>
            {!printMode && (
              <button
                type="button"
                className="actionPill compactPill"
                onClick={onToggleLoop}
                aria-label={loopPaused ? "Play service loop" : "Pause service loop"}
                aria-pressed={!loopPaused}
              >
                {auto ? (
                  <Pause size={13} />
                ) : (
                  <Play size={13} fill="currentColor" />
                )}
                {auto ? "Looping" : "Paused"}
              </button>
            )}
          </div>
          {models.map((a, i) => {
            const Icon = serviceIcons[i];
            const active = service === i;
            const isCore = a.status === "Live";
            return (
              <button
                type="button"
                className="serviceItem"
                key={a.name}
                style={theme(a.color)}
                aria-pressed={active}
                onClick={() => select(i)}
              >
                <Icon size={20} />
                <span className="svcLabel">{a.name}</span>
                <em className={"svcStatus " + (isCore ? "live" : "proposed")}>
                  {a.status}
                </em>
                <i className="svcCheck">{active && <Check size={13} />}</i>
                {active && auto && (
                  <motion.i
                    key={service + "-bar"}
                    className="loopProgress"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 6.5, ease: "linear" }}
                  />
                )}
              </button>
            );
          })}
          <div className="serviceMetaBox">
            <div className="serviceMetaTop">
              <span
                className={
                  "availabilityTag " +
                  (m.status === "Live" ? "isLive" : "isProposed")
                }
              >
                {m.availability}
              </span>
            </div>
            <p className="serviceDescription">{m.features}</p>
            <div className="deliverables">
              <h3>Included deliverables</h3>
              <ul>
                {m.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mock">
          <div className="mockHead">
            <Logo size={22} />
            <strong>UV Dashboard</strong>
            <span className="headSep" />
            <span className="headSite">Tupelo Solar · Sample site</span>
            <div className="mockHeadRight">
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
            initial={printMode ? false : { opacity: 0.5 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.28 }}
            className="serviceMapStage"
          >
            <ServiceMapVisual
              service={service}
              reduced={!!reduced}
              idPrefix={idPrefix}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Roadmap({
  loopPaused,
  onToggleLoop,
  printMode = false,
}: {
  loopPaused: boolean;
  onToggleLoop: () => void;
  printMode?: boolean;
}) {
  const reduced = useReducedMotion() || printMode;
  const [track, set] = useState(0);
  const auto = !loopPaused && !reduced;
  const t = tracks[track];

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => set((s) => (s + 1) % tracks.length), 6500);
    return () => clearTimeout(id);
  }, [track, auto]);

  return (
    <div className="page roadmap">
      <Title i={4} />
      <p className="subtitle">
        Running stability, subscriptions, drone/spatial/thermal readiness and
        multi-tenancy in parallel.
      </p>
      <div className="masterRoad">
        <div className="roadLeft">
          <div className="roadHeader">
            <div className="roadTitleCell">
              <span>2027 Workstreams</span>
              {!printMode && (
                <button
                  type="button"
                  className="actionPill compactPill"
                  onClick={onToggleLoop}
                  aria-label={loopPaused ? "Play roadmap loop" : "Pause roadmap loop"}
                  aria-pressed={!loopPaused}
                >
                  {auto ? (
                    <Pause size={12} />
                  ) : (
                    <Play size={12} fill="currentColor" />
                  )}
                  {auto ? "Looping" : "Paused"}
                </button>
              )}
            </div>
            <div className="quarterCols">
              <span>Q1 2027</span>
              <span>Q2 2027</span>
              <span>Q3 2027</span>
              <span>Q4 2027</span>
            </div>
          </div>
          <div className="trackList">
            {tracks.map((a, i) => {
              const active = track === i;
              const sec =
                "secondaryBar" in a ? a.secondaryBar : undefined;
              return (
                <button
                  type="button"
                  className={"track" + (sec ? " hasSubLane" : "")}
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
                    <div className={"barLane" + (sec ? " dual" : "")}>
                      <motion.div
                        className="ganttBar"
                        initial={reduced ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: reduced ? 0 : 0.55 + i * 0.08,
                          ease: "easeOut",
                        }}
                        style={{
                          marginLeft: (a.startQuarter / 4) * 100 + "%",
                          width: (a.quarters / 4) * 100 + "%",
                        }}
                      >
                        <span>{a.barLabel}</span>
                        {a.id === "Track 0" && <ArrowRight size={14} />}
                      </motion.div>
                      {sec && (
                        <motion.div
                          className={
                            "ganttBar subBar" + (sec.dashed ? " dashed" : "")
                          }
                          initial={reduced ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: reduced ? 0 : 0.65,
                            delay: reduced ? 0 : 0.14,
                            ease: "easeOut",
                          }}
                          style={{
                            ...theme(sec.color),
                            marginLeft: (sec.startQuarter / 4) * 100 + "%",
                            width: (sec.quarters / 4) * 100 + "%",
                          }}
                        >
                          <span>{sec.label}</span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                  {active && auto && (
                    <motion.i
                      key={track + "-roadbar"}
                      className="loopProgress"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6.5, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="roadNote">
            <Flame size={14} color="#c084fc" />
            <span>
              <strong>Thermal Inspections</strong> is scheduled under Project
              1B for <strong>Q2–Q3 2027</strong> pilot validation, ahead of Q4
              external tenant onboarding.
            </span>
          </div>
        </div>

        <div className="roadRight">
          <motion.div
            className="workDetail"
            style={theme(t.color)}
            key={t.id}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="detailTop">
              <span className="kicker">{t.id}</span>
              <span className="gatePill">{t.when}</span>
            </div>
            <h2>{t.name}</h2>
            <List rows={t.scope} />
            <div className="detailFoot">
              <div>
                <small>Key milestone & inputs</small>
                <p>{t.needs}</p>
              </div>
              <div>
                <small>Customer outcome</small>
                <p>{t.outcome}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Closing({
  onRestart,
  printMode = false,
}: {
  onRestart?: () => void;
  printMode?: boolean;
}) {
  return (
    <div className="hero closingSlide">
      <img
        className="heroBg closingBg"
        src={media["aerial.png"]}
        alt=""
        aria-hidden="true"
      />
      <div className="closingShade" />
      <div className="page closingPage">
        <span className="kicker">{closing.kicker}</span>
        <h1>{titles[5]}</h1>
        <p className="subtitle closingLead">{closing.lead}</p>

        <div className="proofGrid">
          {closing.metrics.map((item) => (
            <div
              key={item.label}
              className="proofCard"
              style={theme(item.color)}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <small>{item.detail}</small>
            </div>
          ))}
        </div>

        <div className="nextStepsHead">
          <Flag size={16} color="#ff6b35" />
          <h2>Next steps & key decisions</h2>
        </div>
        <div className="decisionGrid">
          {closing.nextSteps.map((step) => (
            <div
              key={step.tag}
              className="decisionCard"
              style={theme(step.color)}
            >
              <span className="decisionTag">{step.tag}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </div>
          ))}
        </div>

        <div className="closingFoot">
          {!printMode && (
            <div className="closingActions">
              <button
                type="button"
                className="outline closingBtn"
                onClick={onRestart}
              >
                <RotateCcw size={16} />
                Restart deck
              </button>
              <button
                type="button"
                className="primary closingBtn"
                onClick={() => window.print()}
              >
                <Printer size={16} />
                Print / Export PDF
              </button>
            </div>
          )}
          <span className="closingDisclaimer">
            Product screens & prototype scope are illustrated locally · No
            pricing or delivery dates committed.
          </span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [slide, setSlide] = useState<number>(readInitialHashSlide);
  const [overview, setOverview] = useState(false);
  const [full, fullscreen] = useState(false);
  const [viewport, setViewport] = useState(getViewportState);
  const [help, setHelp] = useState(false);
  const [loopPaused, setLoopPaused] = useState<boolean>(readInitialPaused);

  useLayoutEffect(() => {
    const syncSize = () => {
      const next = getViewportState();
      setViewport(next);
      document.documentElement.style.setProperty("--scale", String(next.scale));
      document.documentElement.dataset.compact = next.compact
        ? "true"
        : "false";
    };
    const fs = () => fullscreen(!!document.fullscreenElement);
    syncSize();
    window.addEventListener("resize", syncSize);
    document.addEventListener("fullscreenchange", fs);
    return () => {
      window.removeEventListener("resize", syncSize);
      document.removeEventListener("fullscreenchange", fs);
    };
  }, []);

  useEffect(() => {
    const targetHash = "#" + fmt(slide + 1);
    if (window.location.hash !== targetHash) {
      try {
        window.history.replaceState(null, "", targetHash);
      } catch {
        // Ignore restricted history API in sandboxed file contexts
      }
    }
  }, [slide]);

  useEffect(() => {
    const onHash = () => setSlide(readInitialHashSlide());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function toggleLoop() {
    setLoopPaused((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PAUSED_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function go(i: number) {
    setSlide(Math.min(Math.max(i, 0), TOTAL_SLIDES - 1));
    setOverview(false);
    setHelp(false);
    if (viewport.compact) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  function next() {
    if (slide < TOTAL_SLIDES - 1) go(slide + 1);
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
        setOverview((v) => !v);
        setHelp(false);
        return;
      }
      if (k === "f") {
        fs();
        return;
      }
      if (k === "?") {
        setHelp((v) => !v);
        return;
      }
      if (+k > 0 && +k <= TOTAL_SLIDES) {
        go(+k - 1);
        return;
      }
      if (overview || help) return;
      if (k === "home") go(0);
      if (k === "end") go(TOTAL_SLIDES - 1);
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

  const mainStyle: CSSProperties = viewport.compact
    ? {}
    : { transform: "translate(-50%,-50%) scale(" + viewport.scale + ")" };

  const slideElements = [
    <Hero key="hero" onExplore={() => go(1)} />,
    <Product key="product" />,
    <Architecture key="arch" />,
    <Commercial
      key="commercial"
      loopPaused={loopPaused}
      onToggleLoop={toggleLoop}
    />,
    <Roadmap
      key="roadmap"
      loopPaused={loopPaused}
      onToggleLoop={toggleLoop}
    />,
    <Closing key="closing" onRestart={() => go(0)} />,
  ];

  const overviewIcons = [
    RadioTower,
    Smartphone,
    Layers3,
    SquareStack,
    ChartNoAxesCombined,
    Flag,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={viewport.compact ? "compactStage" : "scaledStage"}
        style={mainStyle}
        onClickCapture={(e) => {
          if (e.detail > 0) (e.target as Element).closest("button")?.blur();
        }}
      >
        <header>
          <button
            type="button"
            className="wordmark"
            onClick={() => go(0)}
            aria-label="Utility Vision — Go to slide 1"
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
            {!viewport.compact && (
              <Tool label="Fullscreen (F)" onClick={fs}>
                {full ? <Minimize /> : <Maximize />}
              </Tool>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={slide}
            className="slideSection"
            aria-label={titles[slide]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            {slideElements[slide]}
          </motion.section>
        </AnimatePresence>

        <footer>
          <div className="counter">
            {fmt(slide + 1)} <span>/ {fmt(TOTAL_SLIDES)}</span>
          </div>
          <div className="pagination" role="navigation" aria-label="Slides">
            {titles.map((t, i) => (
              <button
                type="button"
                key={i}
                title={t}
                aria-label={`Slide ${i + 1}: ${t}`}
                aria-current={slide === i ? "step" : undefined}
                onClick={() => go(i)}
                className={i <= slide ? "passed" : ""}
              />
            ))}
          </div>
          <div className="footerNav">
            <Tool label="Previous slide" onClick={prev} disabled={slide === 0}>
              <ArrowLeft />
            </Tool>
            <Tool
              label="Next slide"
              onClick={next}
              disabled={slide === TOTAL_SLIDES - 1}
            >
              <ArrowRight />
            </Tool>
          </div>
        </footer>

        {overview && (
          <Pop
            label="Slide overview"
            close={() => setOverview(false)}
            className="overviewDialog"
          >
            <div className="overviewPanel">
              <h2>Slide overview</h2>
              <div className="overviewList">
                {titles.map((t, i) => {
                  const I = overviewIcons[i];
                  return (
                    <button
                      type="button"
                      key={i}
                      className={slide === i ? "current" : ""}
                      aria-current={slide === i ? "page" : undefined}
                      onClick={() => go(i)}
                    >
                      <small>{fmt(i + 1)}</small>
                      <I size={22} />
                      <span className="overviewText">
                        <strong>{t}</strong>
                        <em>{chapters[i]}</em>
                      </span>
                      <ArrowUpRight className="ml-auto" size={18} />
                    </button>
                  );
                })}
              </div>
            </div>
          </Pop>
        )}

        {help && (
          <Pop label="Keyboard shortcuts" close={() => setHelp(false)}>
            <div className="detail">
              <h2>Keyboard shortcuts</h2>
              {[
                ["←   →", "Previous / next slide"],
                ["1 – 6", "Jump to a slide"],
                ["O", "Slide overview"],
                ["F", "Fullscreen"],
                ["Esc", "Dismiss panel"],
                ["?", "Keyboard shortcuts"],
              ].map(([a, b]) => (
                <div key={a} className="shortcut">
                  <kbd>{a}</kbd>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </Pop>
        )}
      </main>

      <div className="printDeck" aria-hidden="true">
        {[
          <Hero key="p0" idPrefix="p-" printMode />,
          <Product key="p1" printMode />,
          <Architecture key="p2" printMode />,
          <Commercial
            key="p3"
            loopPaused
            onToggleLoop={() => {}}
            idPrefix="p-"
            printMode
          />,
          <Roadmap key="p4" loopPaused onToggleLoop={() => {}} printMode />,
          <Closing key="p5" printMode />,
        ].map((el, i) => (
          <div className="printSlide" key={i}>
            <div className="printHeader">
              <div className="wordmark">
                <Logo size={36} />
                <span>
                  Utility<em>Vision</em>
                </span>
              </div>
              <div className="chapter">{chapters[i]}</div>
            </div>
            {el}
            <div className="printFooter">
              <div className="counter">
                {fmt(i + 1)} <span>/ {fmt(TOTAL_SLIDES)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
