import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: "hospital",
    no: "01",
    title: "Sustainable Hospital",
    subtitle: "Data-driven healthcare architecture",
    year: "2026",
    type: "Healthcare / System Design",
    cover: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=80",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80",
    ],
    intro: "A hospital proposal reorganized by digital triage, outpatient routing, and spatial efficiency.",
    concept:
      "The project asks how medical space can change when the first diagnosis no longer begins inside the hospital. By shifting part of the decision-making process to a digital pre-check system, the hospital becomes less of a waiting machine and more of a precise care sequence.",
    process: [
      ["01", "Digital Triage", "Home self-check data separates urgent, non-urgent, outpatient, and admission flows before arrival."],
      ["02", "Spatial Routing", "Patients enter with a pre-defined path, reducing lobby congestion and repeated movement."],
      ["03", "Ward Shift", "Saved area is redirected toward smaller, higher-quality patient rooms and recovery spaces."],
    ],
  },
  {
    id: "museum",
    no: "02",
    title: "History Museum",
    subtitle: "Memory, sequence, and threshold",
    year: "2025",
    type: "Cultural / Museum",
    cover: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=80",
    images: [
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
    ],
    intro: "A museum designed as a controlled sequence of compression, light, silence, and public reconnection.",
    concept:
      "Rather than treating exhibition rooms as isolated boxes, this proposal organizes memory as a route. Visitors move through thresholds that slow the body, soften the light, and prepare attention before each exhibition zone.",
    process: [
      ["01", "Threshold", "Entry spaces compress movement and separate the visitor from the speed of the city."],
      ["02", "Sequence", "Rooms unfold gradually from bright public edges to quieter internal galleries."],
      ["03", "Return", "The final route reconnects the museum experience back to an open civic layer."],
    ],
  },
  {
    id: "living",
    no: "03",
    title: "Neighborhood Living",
    subtitle: "Small building, public edge",
    year: "2024",
    type: "Commercial / Office",
    cover: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
    ],
    intro: "A neighborhood-scale building between cafe, office, and everyday street life.",
    concept:
      "The project studies how a small commercial building can hold two opposite conditions: an open street-facing cafe and a quieter office layer above. The architecture becomes a filter between daily public activity and controlled work space.",
    process: [
      ["01", "Open Base", "The lower mass works as a public layer connected to the street and cafe program."],
      ["02", "Controlled Core", "Office circulation is separated to maintain privacy without disconnecting the building atmosphere."],
      ["03", "Urban Rhythm", "Facade rhythm organizes scale and gives the small building a clear street identity."],
    ],
  },
];

function nextIndex(current, length) {
  return (current + 1) % length;
}

function prevIndex(current, length) {
  return (current - 1 + length) % length;
}

function TopBar({ detail, onBack }) {
  return (
    <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-5 text-[13px] tracking-tight text-neutral-950 md:px-12">
      <button onClick={detail ? onBack : undefined} className="font-semibold transition hover:opacity-50">
        {detail ? "← Back" : "KIM TAE HYUN"}
      </button>
      <nav className="hidden gap-8 text-[12px] text-neutral-500 md:flex">
        <span>Architecture</span>
        <span>System</span>
        <span>Portfolio</span>
      </nav>
    </header>
  );
}

function Home({ activeIndex, setActiveIndex, openProject }) {
  const active = projects[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => nextIndex(prev, projects.length));
    }, 5400);
    return () => window.clearInterval(timer);
  }, [setActiveIndex]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -70) setActiveIndex((prev) => nextIndex(prev, projects.length));
    if (info.offset.x > 70) setActiveIndex((prev) => prevIndex(prev, projects.length));
  };

  return (
    <main className="min-h-screen bg-[#f5f3ee] text-neutral-950 antialiased">
      <section className="px-6 pb-14 pt-24 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid gap-8 lg:grid-cols-[290px_1fr] lg:gap-10">
            <aside className="lg:pt-4">
              <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-neutral-400">Selected Work</p>
              <h1 className="text-[32px] md:text-[48px] font-medium leading-none tracking-[-0.04em]">
                Portfolio
              </h1>

              <div className="mt-9 hidden space-y-2 lg:block">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => openProject(project)}
                    className={`group flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left transition ${
                      index === activeIndex ? "bg-neutral-950 text-white" : "text-neutral-500 hover:bg-white/60 hover:text-neutral-950"
                    }`}
                  >
                    <span className="text-[12px]">{project.no}</span>
                    <span className="max-w-[170px] truncate text-[13px]">{project.title}</span>
                  </button>
                ))}
              </div>

              <div className="mt-10 hidden border-t border-neutral-200 pt-6 text-[12px] leading-6 text-neutral-500 lg:block">
                <p>Architecture portfolio shaped by modeling, automation, and clear spatial logic.</p>
              </div>
            </aside>

            <div>
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.08}
                onDragEnd={handleDragEnd}
                className="relative h-[52vh] min-h-[360px] max-h-[620px] cursor-grab overflow-hidden rounded-[24px] bg-neutral-200 active:cursor-grabbing"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.cover}
                    src={active.cover}
                    alt={active.title}
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0, x: 85, scale: 1.015 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -85, scale: 0.995 }}
                    transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/45 to-transparent p-6 md:p-8">
                  <div className="text-white">
                    <p className="text-[11px] text-white/55">{active.no} / {active.year}</p>
                    <h2 className="mt-2 text-[24px] font-medium tracking-[-0.04em] md:text-[38px]">{active.title}</h2>
                  </div>
                  <button
                    onClick={() => openProject(active)}
                    className="rounded-full bg-white px-5 py-3 text-[12px] text-neutral-950 transition hover:bg-neutral-200"
                  >
                    View project
                  </button>
                </div>
              </motion.div>

              <div className="mt-4 flex items-center justify-center gap-2">
                {projects.map((project, index) => (
                  <button
                    key={project.id}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to ${project.title}`}
                    className={`h-[6px] rounded-full transition-all ${
                      index === activeIndex ? "w-7 bg-neutral-950" : "w-2 bg-neutral-300 hover:bg-neutral-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:hidden">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => openProject(project)}
                onMouseEnter={() => setActiveIndex(index)}
                className="rounded-[22px] border border-neutral-200 bg-[#fbf8f1] p-4 text-left"
              >
                <p className="text-[11px] text-neutral-400">{project.no} / {project.year}</p>
                <p className="mt-8 text-[15px] tracking-[-0.02em]">{project.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto grid max-w-[1480px] gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => openProject(project)}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className="group rounded-[24px] border border-neutral-200 bg-[#fbf8f1] p-3 text-left shadow-sm shadow-black/[0.02] transition hover:shadow-md hover:shadow-black/[0.05]"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] bg-neutral-200">
                <img
                  src={project.cover}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-end justify-between px-2 pb-2 pt-5">
                <div>
                  <p className="text-[11px] text-neutral-400">{project.no} / {project.year}</p>
                  <p className="mt-2 text-[15px] tracking-[-0.02em]">{project.title}</p>
                </div>
                <span className="text-[11px] text-neutral-400 transition group-hover:text-neutral-950">View</span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* PERSONAL / CONTACT / FOOTER */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-[1480px] border-t border-neutral-200 pt-12">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* PERSONAL INFO FIRST */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">Personal Info</p>
              <h3 className="mt-4 max-w-xl text-[26px] font-medium leading-tight tracking-[-0.04em] md:text-[34px]">
                Architecture, modeling tools, and digital workflow.
              </h3>
              <p className="mt-5 max-w-xl text-[13px] leading-7 text-neutral-500">
                I am building an architectural portfolio around design logic, modeling efficiency, and custom tools. This website is a personal archive for projects, studies, and future digital platforms.
              </p>

              <div className="mt-9 grid gap-4 text-[13px] text-neutral-600 sm:grid-cols-2">
                <div className="border-t border-neutral-200 pt-4">
                  <p className="text-[11px] text-neutral-400">Name</p>
                  <p className="mt-1">Kim Tae Hyun / 김태현</p>
                </div>
                <div className="border-t border-neutral-200 pt-4">
                  <p className="text-[11px] text-neutral-400">Location</p>
                  <p className="mt-1">Seoul · Gyeonggi, South Korea</p>
                </div>
                <div className="border-t border-neutral-200 pt-4">
                  <p className="text-[11px] text-neutral-400">Focus</p>
                  <p className="mt-1">Architecture / System / Automation</p>
                </div>
                <div className="border-t border-neutral-200 pt-4">
                  <p className="text-[11px] text-neutral-400">Tools</p>
                  <p className="mt-1">SketchUp · Rhino · AutoCAD · Web</p>
                </div>
              </div>
            </div>

            {/* CONTACT SECOND */}
            <div className="rounded-[26px] border border-neutral-200 bg-[#fbf8f1] p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">Contact</p>
              <h3 className="mt-4 text-[22px] font-medium tracking-[-0.03em]">Let’s connect</h3>
              <p className="mt-4 text-[13px] leading-6 text-neutral-500">
                Available for collaboration, internship, portfolio review, and architectural project inquiries.
              </p>

              <div className="mt-8 grid gap-5 text-[13px] text-neutral-600">
                <div>
                  <p className="text-[11px] text-neutral-400">Email</p>
                  <p className="mt-1">rlaxogus0207@naver.com</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400">Phone</p>
                  <p className="mt-1">+82 10-3318-1766</p>
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400">Website</p>
                  <p className="mt-1">www.kimtaehyun.com</p>
                </div>
              </div>

              <div className="mt-8 border-t border-neutral-200 pt-6">
                <p className="mb-3 text-[11px] text-neutral-400">Links</p>
                <div className="flex flex-wrap gap-3 text-[12px]">
                  <a href="#" className="rounded-full border border-neutral-300 px-3 py-1 transition hover:bg-neutral-100">Behance</a>
                  <a href="#" className="rounded-full border border-neutral-300 px-3 py-1 transition hover:bg-neutral-100">Instagram</a>
                  <a href="#" className="rounded-full border border-neutral-300 px-3 py-1 transition hover:bg-neutral-100">GitHub</a>
                  <a href="#" className="rounded-full border border-neutral-300 px-3 py-1 transition hover:bg-neutral-100">Archive SNS · Soon</a>
                </div>
              </div>
            </div>
          </div>

          {/* MINIMAL FOOTER */}
          <div className="mt-14 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-[11px] text-neutral-400 md:flex-row md:items-center md:justify-between">
            <span>© 2026 Kim Tae Hyun — All rights reserved</span>
            <span>Architecture · System · Portfolio · Archive</span>
          </div>
        </div>
      </section>

    </main>
  );
}

function DiagramBlock({ item, index }) {
  const [no, title, text] = item;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="rounded-[26px] border border-neutral-200 bg-[#fbf8f1] p-6 md:p-7"
    >
      <div className="mb-9 grid h-36 grid-cols-6 gap-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={`rounded-full border border-neutral-300 ${
              (i + index) % 5 === 0 ? "bg-neutral-950" : "bg-transparent"
            }`}
          />
        ))}
      </div>
      <p className="text-[11px] text-neutral-400">{no}</p>
      <h3 className="mt-3 text-[20px] font-medium tracking-[-0.04em]">{title}</h3>
      <p className="mt-4 text-[13px] leading-6 text-neutral-500">{text}</p>
    </motion.div>
  );
}

function ProjectDetail({ project }) {
  return (
    <main className="bg-[#f5f3ee] text-neutral-950 antialiased">
      <section className="px-6 pb-10 pt-24 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">{project.type}</p>
              <h1 className="mt-3 max-w-2xl text-[36px] font-medium leading-[1.02] tracking-[-0.05em] md:text-[58px]">
                {project.title}
              </h1>
            </div>
            <p className="max-w-xl text-[14px] leading-7 text-neutral-500 md:justify-self-end">
              {project.intro}
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] bg-neutral-200">
            <img src={project.cover} alt={project.title} className="h-[54vh] min-h-[380px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="px-6 py-18 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">Concept</p>
            <h2 className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.04em] md:text-[36px]">
              {project.subtitle}
            </h2>
          </div>
          <p className="text-[15px] leading-8 text-neutral-600">{project.concept}</p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-[1480px]">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-400">Process Diagram</p>
              <h2 className="mt-4 text-[30px] font-medium tracking-[-0.05em] md:text-[44px]">How it works</h2>
            </div>
            <span className="hidden text-[12px] text-neutral-400 md:block">SketchUp → Rhino → Presentation</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {project.process.map((item, index) => (
              <DiagramBlock key={item[0]} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12">
        <div className="mx-auto grid max-w-[1480px] gap-5 md:grid-cols-2">
          {project.images.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className={`overflow-hidden rounded-[26px] bg-neutral-200 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <img src={image} alt={`${project.title} visual ${index + 1}`} className="h-[420px] w-full object-cover md:h-[520px]" />
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}

function validateProjects(list) {
  return (
    Array.isArray(list) &&
    list.length >= 3 &&
    list.every(
      (project) =>
        project.id &&
        project.no &&
        project.title &&
        project.cover &&
        project.images.length >= 3 &&
        project.process.length === 3
    )
  );
}

const tests = [
  { name: "project data has enough content", pass: validateProjects(projects) },
  { name: "project ids are unique", pass: new Set(projects.map((p) => p.id)).size === projects.length },
  { name: "slider supports multiple projects", pass: projects.length >= 3 },
  { name: "nextIndex wraps forward", pass: nextIndex(2, 3) === 0 },
  { name: "prevIndex wraps backward", pass: prevIndex(0, 3) === 2 },
];

export default function PortfolioSite() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detail, setDetail] = useState(null);
  const failedTests = tests.filter((test) => !test.pass);

  if (failedTests.length > 0) {
    return (
      <main className="min-h-screen bg-neutral-950 p-8 text-white">
        <h1 className="text-xl">Portfolio data error</h1>
        <ul className="mt-4 list-disc pl-5 text-sm text-white/70">
          {failedTests.map((test) => (
            <li key={test.name}>{test.name}</li>
          ))}
        </ul>
      </main>
    );
  }

  return (
    <>
      <TopBar detail={!!detail} onBack={() => setDetail(null)} />
      {!detail ? (
        <Home activeIndex={activeIndex} setActiveIndex={setActiveIndex} openProject={setDetail} />
      ) : (
        <ProjectDetail project={detail} />
      )}
    </>
  );
}
