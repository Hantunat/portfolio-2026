// portfolio.jsx — Nguyễn Đức Anh Tuấn portfolio
// Single-page game-dev portfolio. React + Babel.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cyan",
  "density": "spacious"
}/*EDITMODE-END*/;

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────

const SPEC_ROWS = [
  { k: "Vai trò", v: "Game Developer", accent: true },
  { k: "Vị trí", v: "Hà Nội, VN" },
  { k: "Trạng thái", v: "Sẵn sàng thực tập" },
  { k: "Engine chính", v: "Unreal Engine 5" },
  { k: "Ngôn ngữ chính", v: "C++ / Blueprint" },
];

const SPEC_BARS = [
  { lbl: "C++ (OOP)", v: 65 },
  { lbl: "Unreal Engine 5", v: 55 },
  { lbl: "Git / Tooling", v: 70 },
  { lbl: "English (đọc tài liệu)", v: 75 },
];

const STRENGTHS = [
  {
    ix: "S.01",
    h: "Tự học chủ động",
    p: "Tự học UE5 và C++ ngoài chương trình trường, hoàn thành dự án BattleBlaster trong 20 ngày."
  },
  {
    ix: "S.02",
    h: "Đam mê game thật sự",
    p: "Chơi và phân tích cơ chế gameplay nhiều thể loại — không chỉ là dev, mà là một game enjoyer."
  },
  {
    ix: "S.03",
    h: "Cầu tiến, không ngại sửa",
    p: "Sẵn sàng tiếp nhận phản hồi và refactor code để làm tốt hơn ở vòng sau."
  },
  {
    ix: "S.04",
    h: "Đọc tài liệu tiếng Anh",
    p: "Không ngại tra cứu Unreal Docs, Stack Overflow, hay xem tutorial tiếng Anh."
  },
];

const SKILLS = [
  {
    span: 7,
    cat: "Game Development",
    h: "Unreal Engine 5",
    desc: "Khoảng 6 tháng tự học. Làm việc song song giữa Blueprint và C++ — hiểu cách Unreal quản lý object qua Garbage Collection, UCLASS, UPROPERTY, UFUNCTION, Delegates.",
    chips: [
      { t: "Blueprint", pri: true },
      { t: "C++ Framework", pri: true },
      { t: "Actor / Component" },
      { t: "GameMode" },
      { t: "UPROPERTY" },
      { t: "Line Trace" },
      { t: "Timer" },
    ],
  },
  {
    span: 5,
    cat: "Ngôn ngữ chính",
    h: "C++ / OOP",
    desc: "Điểm A môn C++ tại trường. Đang tự học chuyên sâu C++ hiện đại và Unreal C++ framework theo lộ trình cá nhân.",
    chips: [
      { t: "C++", pri: true, lvl: "A" },
      { t: "OOP", pri: true },
      { t: "DSA", pri: true, lvl: "A" },
      { t: "Modern C++" },
    ],
  },
  {
    span: 5,
    cat: "Ngôn ngữ khác",
    h: "Đa nền tảng",
    desc: "Học cơ bản ở trường và tự tìm hiểu — đủ để đọc code và chuyển ngữ khi cần.",
    chips: [
      { t: "C" }, { t: "Java" }, { t: "C#" },
      { t: "Python" }, { t: "SQL" }, { t: "PHP" },
    ],
  },
  {
    span: 7,
    cat: "Công cụ & Workflow",
    h: "Tooling",
    desc: "Quen với workflow Git-based, debug trong Visual Studio, xử lý asset cơ bản trong Photoshop.",
    chips: [
      { t: "Git / GitHub", pri: true },
      { t: "Visual Studio", pri: true },
      { t: "Photoshop" },
      { t: "HTML / CSS" },
      { t: "TOEIC (ôn)" },
    ],
  },
];

const PROJECTS = [
  {
    kind: "real",
    slot: "assets/battleblaster.png",
    img: "assets/battleblaster.png",
    corner: "FEATURED",
    time: "20 ngày · 2025",
    tags: ["Unreal Engine 5", "C++", "Cá nhân"],
    title: "BattleBlaster",
    sub: "Game bắn súng góc nhìn thứ ba — Tank vs AI Tower",
    desc: "Dự án cá nhân học UE5 + C++. Người chơi điều khiển Tank, bắn projectile vào các Tower có AI tự động phát hiện và phản công.",
    bullets: [
      "Lập trình điều khiển Tank và cơ chế bắn projectile bằng C++.",
      "Xây dựng AI Tower phát hiện player trong bán kính qua Timer + line trace.",
      "Thiết kế hệ thống Health/Damage dùng chung cho Tank và Tower (Actor Component).",
      "Cài đặt GameMode quản lý điều kiện thắng và chuyển màn.",
    ],
    learn: "Garbage Collection · Blueprint ↔ C++ · Component composition",
    role: "Solo developer",
  },
  {
    kind: "placeholder",
    slot: "next-project-1",
    title: "Dự án tiếp theo",
    sub: "// đang trong quá trình phát triển",
    desc: "Slot dành cho dự án Unreal kế tiếp — có thể là gameplay prototype, mini-game co-op, hoặc system mở rộng từ BattleBlaster.",
    bullets: [
      "Mở rộng hệ thống combat đa dạng hơn (combo, dash, parry).",
      "Học sâu hơn về AI Behavior Tree và EQS.",
      "Thử nghiệm multiplayer cơ bản với UE Replication.",
    ],
  },
  {
    kind: "placeholder",
    slot: "next-project-2",
    title: "Tooling / Plugin",
    sub: "// ý tưởng",
    desc: "Mục tiêu xây dựng một plugin nhỏ hoặc editor tool cho Unreal — học cách contribute vào workflow của team.",
    bullets: [
      "Editor utility widget tự động hoá task lặp lại.",
      "Custom node Blueprint exposed từ C++.",
      "Tài liệu hoá quy trình bằng Markdown trên GitHub.",
    ],
  },
];

const COURSES = [
  { nm: "C++", gr: "A" },
  { nm: "Cấu trúc dữ liệu & Giải thuật", gr: "A" },
  { nm: "Lập trình hướng đối tượng", gr: "A" },
  { nm: "Cơ sở dữ liệu", gr: "A" },
];

const CONTACTS = [
  { k: "Email", v: "ndtagaming@gmail.com", href: "mailto:ndtagaming@gmail.com" },
  { k: "Phone", v: "0347 551 999", href: "tel:+84347551999" },
  { k: "GitHub", v: "github.com/Hantunat", href: "https://github.com/Hantunat" },
  { k: "Location", v: "Hà Nội, Vietnam", href: "#" },
    {
      k: "GitHub",
      v: "github.com/Hantunat",
      href: "https://github.com/Hantunat"
    },
    {
      k: "X (Twitter)",
      v: "x.com/AnhTunNguync8",
      href: "https://x.com/AnhTunNguync8"
    }
  ];

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const cls = `palette-${t.palette} density-${t.density}`;

  return (
    <div className={cls}>
      <div className="bg-grid" />
      <div className="bg-glow" />

      <Nav />
      <main className="shell">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette" />
        <TweakRadio
          label="Theme"
          value={t.palette}
          options={[
            { value: "cyan", label: "Cyan" },
            { value: "matrix", label: "Matrix" },
            { value: "synthwave", label: "Synth" },
            { value: "light", label: "Sáng" },
          ]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={[
            { value: "spacious", label: "Spacious" },
            { value: "compact", label: "Compact" },
          ]}
          onChange={(v) => setTweak("density", v)}
        />
      </TweaksPanel>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTIONS
// ─────────────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="nav">
      <div className="shell nav-inner">
        <a href="#top" className="nav-logo">
          <span className="mark">N</span>
          <span>Nguyễn Đức Anh Tuấn</span>
        </a>
        <div className="nav-links">
          <a href="#about">Giới thiệu</a>
          <a href="#skills">Kỹ năng</a>
          <a href="#projects">Dự án</a>
          <a href="#edu">Học vấn</a>
          <a href="#contact">Liên hệ</a>
        </div>
        <div className="nav-status">
          <span className="dot"></span>
          <span>Sẵn sàng thực tập</span>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="top" className="hero hero-minimal">
      <div>
        <div className="hero-eyebrow">
          <span className="bracket">[</span>
          <span>player_01.profile</span>
          <span className="bracket">]</span>
        </div>
        <h1 className="hero-name">
          NGUYỄN<br/>
          ĐỨC ANH<br/>
          TUẤN.
        </h1>
        <div className="hero-role">
          <span>Game Developer</span>
          <span className="sep">//</span>
          <span>Hà Nội</span>
          <span className="tag">UE5 + C++</span>
        </div>
        <p className="hero-blurb">
          Sinh viên năm 3 ngành <b>Công nghệ Phần mềm</b> tại{" "}
          <b>UTT</b>. Đang trên hành trình tự học <b>Unreal Engine 5</b> +{" "}
          <b>C++ hiện đại</b> — tin rằng game không chỉ là sản phẩm,
          mà là một dạng <b>nghệ thuật tương tác</b> đáng để dành cả sự nghiệp theo đuổi.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">
            Xem dự án
            <span className="arrow">→</span>
          </a>
          <a className="btn btn-ghost" href="#contact">
            Liên hệ
          </a>
        </div>
      </div>

    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec">
      <div className="sec-head">
        <span className="sec-num">// 01</span>
        <h2 className="sec-title">Giới thiệu</h2>
        <span className="sec-line"></span>
      </div>
      <div className="about">
        <div className="about-body">
          <p>
            Mình bắt đầu code từ năm nhất, nhưng <span className="hl">thật sự yêu</span>{" "}
            công việc này khi bắt đầu nghịch <b>Unreal Engine 5</b> — nơi mà code C++
            biến thành một viên đạn bay, một con AI biết tìm bạn, hay một hệ thống
            damage chia sẻ giữa nhiều actor.
          </p>
          <p>
            Mục tiêu của mình không phải là làm "game đẹp" — mà là hiểu sâu{" "}
            <b>framework của Unreal</b>, cách nó quản lý object, cách Blueprint
            và C++ giao tiếp, và cách viết code để team khác dễ đọc, dễ mở rộng.
          </p>
          <p>
            Ngoài lập trình, mình chơi game khá nhiều — và hay <b>phân tích
            cơ chế gameplay</b> khi chơi. Đó là cách mình học design.
          </p>
        </div>
        <div className="strength-list">
          {STRENGTHS.map((s, i) => (
            <div className="strength-item" key={i}>
              <div className="ix">{s.ix}</div>
              <h4>{s.h}</h4>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="sec-head">
        <span className="sec-num">// 02</span>
        <h2 className="sec-title">Kỹ năng</h2>
        <span className="sec-line"></span>
      </div>
      <div className="skills">
        {SKILLS.map((s, i) => (
          <div className={`skill-card span-${s.span}`} key={i}>
            <div className="cat">{s.cat}</div>
            <h3>{s.h}</h3>
            <p className="desc">{s.desc}</p>
            <div className="skill-chips">
              {s.chips.map((c, j) => (
                <span className={"chip" + (c.pri ? " pri" : "")} key={j}>
                  {c.t}
                  {c.lvl && <span className="lvl">[{c.lvl}]</span>}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="sec-head">
        <span className="sec-num">// 03</span>
        <h2 className="sec-title">Dự án</h2>
        <span className="sec-line"></span>
      </div>
      <div className="proj-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={i} p={p} />
        ))}
      </div>
    </section>
  );
}

function ProjectImage({ src, fallback }) {
  const [errored, setErrored] = React.useState(false);
  if (!src || errored) {
    return (
      <div className="img-fallback">
        <div className="ph-art">
          <div className="box">+</div>
          <div>// thay <code>{fallback}</code> bằng screenshot thật</div>
        </div>
      </div>
    );
  }
  return <img src={src} onError={() => setErrored(true)} alt="" />;
}

function ProjectCard({ p }) {
  if (p.kind === "placeholder") {
    return (
      <article className="proj placeholder">
        <div className="proj-media">
          <div className="ph-art">
            <div className="box">+</div>
            <div>// SLOT_AVAILABLE</div>
          </div>
        </div>
        <div className="proj-body">
          <div className="proj-tags">
            <span className="chip">Coming soon</span>
          </div>
          <h3 className="proj-title">{p.title}</h3>
          <p className="proj-sub">{p.sub}</p>
          <p className="proj-desc">{p.desc}</p>
          <ul className="proj-bullets">
            {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
      </article>
    );
  }
  return (
    <article className="proj">
      <div className="proj-media">
        {p.corner && <span className="corner-tag">★ {p.corner}</span>}
        {p.time && <span className="corner-time">{p.time}</span>}
        <ProjectImage src={p.img} fallback={p.slot} />
        <div className="scan"></div>
      </div>
      <div className="proj-body">
        <div className="proj-tags">
          {p.tags.map((t, i) => (
            <span className={"chip" + (i === 0 ? " pri" : "")} key={i}>{t}</span>
          ))}
        </div>
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-sub">{p.sub}</p>
        <p className="proj-desc">{p.desc}</p>
        <ul className="proj-bullets">
          {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        <div className="proj-foot">
          <span className="learn">Đã học · {p.learn}</span>
          <span className="role">{p.role}</span>
        </div>
      </div>
    </article>
  );
}

function Education() {
  return (
    <section id="edu" className="sec">
      <div className="sec-head">
        <span className="sec-num">// 04</span>
        <h2 className="sec-title">Học vấn</h2>
        <span className="sec-line"></span>
      </div>
      <div className="edu">
        <div className="edu-main">
          <div className="edu-school">
            <h3>Đại học Công nghệ Giao thông Vận tải</h3>
            <span className="date">09/2023 — nay</span>
          </div>
          <p className="edu-major">
            Ngành Công nghệ Thông tin — Chuyên ngành Công nghệ Phần mềm
          </p>
          <div className="edu-stat">
            <span className="num">3.2</span>
            <span className="denom">/ 4.0</span>
            <span className="lbl">GPA hiện tại</span>
          </div>
          <ul className="course-list">
            {COURSES.map((c, i) => (
              <li key={i}>
                <span className="nm">{c.nm}</span>
                <span className={"gr" + (c.dim ? " dim" : "")}>{c.gr}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="activity">
          <h4>// Hoạt động & Tự học</h4>
          <div className="item">
            <h5>AI for Social Challenge 2025</h5>
            <p>Tham gia cuộc thi AI cấp trường — học cách trình bày ý tưởng và làm việc trong thời gian gấp.</p>
          </div>
          <div className="item">
            <h5>Tự học Unreal C++ Framework</h5>
            <p>Lộ trình cá nhân: UCLASS, Garbage Collection, Delegates, Memory model — học từ Unreal Docs + tutorial tiếng Anh.</p>
          </div>
          <div className="item">
            <h5>Modern C++ deep-dive</h5>
            <p>Tự đọc và thực hành các tính năng C++17/20 — smart pointers, move semantics, templates.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="sec">
      <div className="sec-head">
        <span className="sec-num">// 05</span>
        <h2 className="sec-title">Liên hệ</h2>
        <span className="sec-line"></span>
      </div>
      <div className="contact modern-contact">
        <div className="contact-msg">
          <h2 className="modern-title">
            <span className="hl">Kết nối với mình</span>
          </h2>
          <p className="modern-desc">
            Đừng ngần ngại liên hệ để trao đổi về dự án, hợp tác hoặc cơ hội nghề nghiệp.<br/>
            <b>Luôn sẵn sàng phản hồi nhanh chóng!</b>
          </p>
          <a className="modern-cta" href="mailto:your.email@example.com">Gửi Email</a>
        </div>
        <div className="contact-list modern-list">
          {CONTACTS.map((c, i) => (
            <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener">
              <span className="k">{c.k}</span>
              <span className="v">{c.v}</span>
              <span className="arr">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot shell">
      <span>© 2026 Nguyễn Đức Anh Tuấn</span>
      <div className="build">
        <a href="https://github.com/Hantunat" target="_blank" rel="noopener">github.com/Hantunat</a>
        <span className="v">ndtagaming@gmail.com</span>
      </div>
    </footer>
  );
}
