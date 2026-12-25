import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionConfig,
} from "framer-motion";
import {
  CalendarDays,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  Copy,
  Plus,
  Minus,
} from "lucide-react";
import { p } from "./data/profile";
import { site } from "./data/siteConfig";
import { photos } from "./data/gallery";
import { services } from "./data/services";
import { skills, strength } from "./data/skills";
import { timeline } from "./data/timeline";
import { events } from "./data/events";
import { videos } from "./data/videos";
import { contact as c } from "./data/socialLinks";
import { posts } from "./content/blog";
import { Gallery, Arrows } from "./Gallery";
import "./style.css";
const menu = [
  ["/#home", "Trang chủ"],
  ["/#about", "Giới thiệu"],
  ...(services.some((s) => s.enabled) ? [["/#services", "Dịch vụ"]] : []),
  ["/#journey", "Hành trình"],
  ["/#portfolio", "Portfolio"],
  ...(posts.length ? [["/blog", "Blog"]] : []),
  ["/#contact", "Liên hệ"],
];
const logo = (
  <Link className="logo" to="/#home" aria-label={p.brand}>
    D<span>V</span>H
  </Link>
);
const nav = menu.map(([url, label]) => (
  <Link key={url} to={url}>
    {label}
  </Link>
));
function Header() {
  const [open, set] = useState(false),
    [active, mark] = useState("home");
  const { pathname } = useLocation();
  useEffect(() => {
    function check() {
      mark(
        pathname === "/"
          ? menu
              .filter(
                ([u]) =>
                  (document.getElementById(u.slice(2))?.getBoundingClientRect()
                    .top ?? Infinity) <
                  innerHeight * 0.45,
              )
              .at(-1)?.[0]
              .slice(2) || "home"
          : "",
      );
    }
    check();
    addEventListener("scroll", check);
    return () => removeEventListener("scroll", check);
  }, [pathname]);
  const [dark, toggle] = useState(false);
  useEffect(() => {
    const check = () => toggle(scrollY > 40);
    addEventListener("scroll", check);
    return () => removeEventListener("scroll", check);
  }, []);
  return (
    <header
      className={dark || open || pathname !== "/" ? "dark" : ""}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) set(false);
      }}
    >
      {logo}
      <nav className={open ? "open" : ""}>
        {menu.map(([u, l]) => (
          <Link
            className={
              u === "/#" + active ||
              (u === "/blog" && pathname.startsWith("/blog"))
                ? "active"
                : ""
            }
            key={u}
            to={u}
          >
            {l}
          </Link>
        ))}
      </nav>
      <a className="btn book" href={c.zalo} target="_blank" rel="noopener">
        <CalendarDays />
        Đặt lịch MC
      </a>
      <button
        aria-label="Menu"
        aria-expanded={open}
        className="hamb"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Hero() {
  const [i, set] = useState(0),
    { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 1000], [0, 90]),
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || p.hero.length < 2) return;
    const timer = window.setInterval(
      () => set((current) => (current + 1) % p.hero.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [reduce]);
  return (
    <section id="home">
      <motion.div className="back" style={{ y: reduce ? 0 : y }}>
        {p.hero.map((id, j) => (
          <img
            key={id}
            className={i === j ? "visible" : ""}
            src={photos[id].src}
            fetchPriority={j ? "low" : "high"}
            alt={i === j ? "MC " + p.name + " trên sân khấu" : ""}
          />
        ))}
      </motion.div>
      <motion.div
        className="copy"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <small>{p.role}</small>
        <h1>
          <span className="sr-only">MC </span>
          {p.name}
        </h1>
        <em>{p.slogan}</em>
        <p>“{p.quote}”</p>
        <div className="flex gap-4 actions">
          <a className="btn fill" href="#about">
            Khám phá Profile
            <ArrowDown />
          </a>
          <a className="btn" href={c.zalo} target="_blank" rel="noopener">
            Liên hệ đặt lịch
            <ArrowUpRight />
          </a>
        </div>
      </motion.div>
      <div className="controls">
        <a href="#about" className="scroll">
          <i />
          Cuộn xuống
        </a>
        <div className="flex items-center gap-5">
          <b>0{i + 1}</b>
          <div className="track">
            <div style={{ width: (100 * (i + 1)) / p.hero.length + "%" }} />
          </div>
          0{p.hero.length}
          <Arrows move={(d) => set((i + d + p.hero.length) % p.hero.length)} />
        </div>
      </div>
    </section>
  );
}
function Facts({ data }: { data: Record<string, string> }) {
  return (
    <dl>
      {Object.entries(data)
        .filter(([, v]) => v && !/cập nhật/i.test(v))
        .map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
    </dl>
  );
}
function Services() {
  const list = services.filter((s) => s.enabled),
    [i, set] = useState(0);
  return list.length ? (
    <section id="services">
      <small>Dịch vụ</small>
      <h2>Đồng hành cùng bạn</h2>
      <div className="split">
        <img
          className="sticky top-28"
          loading="lazy"
          src={photos[list[i].image].thumb}
          alt={p.brand}
        />
        <div>
          {list.map((s, j) => (
            <div className="service" key={s.name}>
              <button aria-expanded={i === j} onClick={() => set(j)}>
                <b>{String(j + 1).padStart(2, "0")}</b>
                {s.name}
                {i === j ? <Minus /> : <Plus />}
              </button>
              {i === j && (
                <div>
                  <p>{s.text}</p>
                  <a href={c.zalo} className="link" target="_blank" rel="noopener">
                    Liên hệ đặt lịch <ArrowUpRight />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  ) : null;
}
function Home() {
  return (
    <>
      <Hero />
      <section id="about" className="light split">
        <img loading="lazy" src={photos[p.portrait].thumb} alt={p.name} />
        <div>
          <small>Giới thiệu • {p.brand}</small>
          <h2>Người kết nối những khoảnh khắc.</h2>
          <p>
            Xin chào, tôi là {p.name} – một MC trẻ đang theo đuổi niềm đam mê
            dẫn chương trình tại Hà Nội.
          </p>
          <p>
            Với {p.experience} kinh nghiệm dẫn chương trình sự kiện, tôi luôn
            mong muốn mang đến sự chỉn chu, tinh tế và nguồn năng lượng tích cực
            trong mỗi chương trình mà mình đảm nhiệm.
          </p>
          {p.bio.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <Facts data={p.facts} />
          <details>
            <summary>Kinh nghiệm và chuyên môn</summary>
            <Facts data={skills} />
            {strength && (
              <div className="mt-4">
                <b className="block mb-1.5">Thế mạnh cá nhân</b>
                <p className="!my-0">{strength}</p>
              </div>
            )}
          </details>
        </div>
      </section>
      <Services />
      <section className="light split" id="journey">
        <div>
          <small>Hành trình</small>
          <h2>Chuyện nghề MC</h2>
          {timeline.map((t) => (
            <article key={t.title}>
              <b>{t.date}</b>
              <h3>{t.title}</h3>
              <FormattedBody text={t.text} />
            </article>
          ))}
        </div>
        <div>
          <small>Sự kiện tiêu biểu</small>
          {events.map((e) => (
            <Link className="block mt-6" key={e.slug} to={"/su-kien/" + e.slug}>
              <img loading="lazy" src={photos[e.cover].thumb} alt={e.title} />
              <h3>{e.title} ↗</h3>
            </Link>
          ))}
        </div>
      </section>
      <PortfolioSection />
      {!!posts.length && <Stories />}
    </>
  );
}
function PortfolioSection() {
  const [tab, setTab] = useState<"photos" | "voiceoff" | "singing">("photos");
  const voiceOffVideos = videos.filter((v) => v.tag === "Voice Off");
  const singingVideos = videos.filter((v) => v.tag === "Ca hát");
  const tabs: { id: "photos" | "voiceoff" | "singing"; label: string }[] = [
    { id: "photos", label: "Hình ảnh" },
    ...(voiceOffVideos.length
      ? [{ id: "voiceoff" as const, label: "Voice Off" }]
      : []),
    ...(singingVideos.length
      ? [{ id: "singing" as const, label: "Ca hát" }]
      : []),
  ];
  const activeVideos = tab === "voiceoff" ? voiceOffVideos : singingVideos;

  return (
    <section id="portfolio">
      <small>Portfolio</small>
      <h2>Dấu ấn sân khấu</h2>
      <div className="flex flex-wrap gap-3 mb-8" role="tablist" aria-label="Danh mục Portfolio">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={
                active
                  ? "gallery-label"
                  : "px-[14px] py-[7px] rounded-[30px] text-[13px] border border-white/25 text-white/80 hover:border-[var(--gold)] hover:text-[var(--gold)]"
              }
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "photos" ? (
        <Gallery />
      ) : (
        <div
          className={
            activeVideos.length > 1 ? "grid gap-6 md:grid-cols-2" : "max-w-3xl"
          }
        >
          {activeVideos.map((v) => {
            const isLocalVideo = /\.(mp4|webm|mov)$/i.test(v.url);
            return (
              <div
                key={v.url}
                className="rounded-sm overflow-hidden border border-white/15 bg-[#141414] hover:border-[var(--gold)]/60 transition-colors"
              >
                {isLocalVideo ? (
                  <video
                    className="w-full aspect-video bg-black object-contain"
                    src={v.url}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <a
                    className="block p-6 hover:text-[var(--gold)]"
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {v.title} ↗
                  </a>
                )}
                {(v.title || v.description) && (
                  <div className="p-5">
                    {v.tag && (
                      <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[var(--gold)] mb-1.5">
                        {v.tag}
                      </span>
                    )}
                    {v.title && (
                      <h3 className={`!mt-0 text-xl ${v.description ? "!mb-2" : "!mb-0"}`}>
                        {v.title}
                      </h3>
                    )}
                    {v.description && (
                      <p className="!my-0 text-sm opacity-80">{v.description}</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
function FormattedBody({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-4 leading-relaxed ${className}`}>
      {text.split("\n\n").map((block, idx) => {
        const lines = block.split("\n");
        const bullets = lines.filter((l) => l.startsWith("- "));
        const lead = lines.filter((l) => !l.startsWith("- "));
        return (
          <div key={idx} className="space-y-2">
            {lead.map((line, lIdx) => {
              const colon = line.indexOf(":");
              if (idx === 0 && lIdx === 0 && lines.length > 1) {
                return (
                  <p key={lIdx} className="!opacity-100 font-semibold !mb-2">
                    {line}
                  </p>
                );
              }
              if (colon > 0 && colon <= 45) {
                return (
                  <p key={lIdx} className="!opacity-90">
                    <strong className="font-semibold !opacity-100">
                      {line.slice(0, colon + 1)}
                    </strong>
                    {line.slice(colon + 1)}
                  </p>
                );
              }
              return (
                <p key={lIdx} className="!opacity-85">
                  {line}
                </p>
              );
            })}
            {!!bullets.length && (
              <ul className="list-disc pl-6 space-y-2">
                {bullets.map((item, bIdx) => {
                  const content = item.slice(2);
                  const colon = content.indexOf(":");
                  return (
                    <li key={bIdx} className="pl-1">
                      {colon > 0 ? (
                        <>
                          <strong className="font-semibold">
                            {content.slice(0, colon + 1)}
                          </strong>
                          <span className="opacity-85">
                            {content.slice(colon + 1)}
                          </span>
                        </>
                      ) : (
                        <span className="opacity-85">{content}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
function Stories() {
  return (
    <section className="light">
      <h2>Nhật ký sân khấu</h2>
      {posts.map((a) => (
        <Link key={a.slug} to={"/blog/" + a.slug}>
          <small>{a.category}</small>
          <h3>{a.title} ↗</h3>
        </Link>
      ))}
    </section>
  );
}
const links = [
  ["Gọi " + c.phone, c.phone && "tel:" + c.phone],
  ["Zalo", c.zalo],
  ["Facebook", c.facebook],
  ["TikTok", c.tiktok],
  [c.email, c.email && "mailto:" + c.email],
].filter(([, url]) => url && !/cập nhật/i.test(url));
const socials = links.map(([name, url]) => (
  <a
    key={url}
    href={url}
    target={url.startsWith("http") ? "_blank" : undefined}
    rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
  >
    {name} ↗
  </a>
));
function Contact() {
  const [msg, set] = useState("");
  const info = [
    "MC " + p.name,
    p.area,
    ...Object.values(c).filter((v) => v && !/cập nhật/i.test(v)),
  ].join("\n");
  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      set("Đã sao chép " + label);
    } catch {
      prompt("Sao chép nội dung", text);
    }
  }
  return (
    <>
      <section id="contact" className="light">
        <small>Liên hệ đặt lịch</small>
        <h2>MC {p.name}</h2>
        <p>{p.area}</p>
        <div className="flex flex-wrap gap-5">{socials}</div>
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            className="btn fill"
            onClick={() =>
              copy(
                "Chào " +
                  p.brand +
                  ", mình muốn đặt lịch MC.\nTên khách hàng: \nNgày tổ chức: \nĐịa điểm: \nLoại sự kiện: \nYêu cầu: ",
                "mẫu đặt lịch",
              )
            }
          >
            <Copy />
            Sao chép mẫu đặt lịch
          </button>
          <button className="btn" onClick={() => copy(info, "thông tin")}>
            <Copy />
            Sao chép thông tin
          </button>
        </div>
        <p role="status">{msg}</p>
      </section>
      <footer>
        {logo}
        <em>{p.slogan}</em>
        <div className="flex flex-wrap gap-5 my-8">
          {nav}
          {socials}
        </div>
        © MC {p.name}
        <a className="round float-right" href="#top" aria-label="Về đầu trang">
          <ArrowUp />
        </a>
      </footer>
      <a
        href={c.zalo}
        target="_blank"
        rel="noopener"
        aria-label="Đặt lịch qua Zalo"
        className="quick round"
      >
        <CalendarDays />
      </a>
    </>
  );
}
function App() {
  const loc = useLocation();
  useEffect(() => {
    const id = loc.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      [...events, ...posts].find((e) => loc.pathname.endsWith("/" + e.slug))
        ?.title || site.title;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document.querySelectorAll("h2").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loc]);
  return (
    <div id="top">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {events.map((e) => (
            <Route
              key={e.slug}
              path={"/su-kien/" + e.slug}
              element={
                <section className="detail">
                  <Link to="/#journey">← Hành trình</Link>
                  <h2>{e.title}</h2>
                  <small>
                    {[e.time, e.place, e.role].filter(Boolean).join(" · ")}
                  </small>
                  <FormattedBody text={e.body} className="my-8 max-w-[760px]" />
                  {e.video && (
                    <a className="link" href={e.video}>
                      Xem video ↗
                    </a>
                  )}
                  <div className="mt-10">
                    <Gallery album={e.album} />
                  </div>
                </section>
              }
            />
          ))}
          {!!posts.length && <Route path="/blog" element={<Stories />} />}
          {posts.map((a) => (
            <Route
              key={a.slug}
              path={"/blog/" + a.slug}
              element={
                <section className="detail">
                  <Link to="/blog">← Nhật ký sân khấu</Link>
                  <h2>{a.title}</h2>
                  <img src={photos[a.image].thumb} alt={a.title} />
                  <p className="whitespace-pre-line">{a.body}</p>
                </section>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <section>
                <Link to="/">Về trang chủ</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Contact />
    </div>
  );
}
Object.entries(site).forEach(([k, v]) =>
  document.documentElement.style.setProperty("--" + k, v),
);
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </MotionConfig>,
);
