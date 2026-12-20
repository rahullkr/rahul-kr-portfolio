"use client";
import { setupMotion } from './motion';
import { gsap } from "gsap";
import { useEffect, useState, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  UserRound, Mail, Tag, MessageSquare, Check,
  Boxes,
  Cloud,
  Terminal,
} from "lucide-react";
import { projects, expertise, git, email, asset } from "./data";
const upwork = "https://www.upwork.com/freelancers/~01df5a2096782e9c5e";
const nav = ["Home", "Services", "Works", "Experience", "Contact"];
function NewTabLink(props: React.ComponentPropsWithoutRef<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

function Preview({ i }: { i: number }) {
  return i < 2 ? (
    <img
      alt={projects[i][0] + " screenshot"}
      src={asset + (i ? 3 : 0) + ".webp"}
    />
  ) : (
    <div className="art">
      <Boxes size={68} strokeWidth={1.2} />
      {projects[i][0]}
    </div>
  );
}
function Works() {
  const [id, select] = useState(0),
    dialog = useRef<HTMLDialogElement>(null);
  const [name, , stack, detail, repo, url] = projects[id];
  return (
    <section id="works">
      <h2>Selected Works.</h2>
      {projects.map(([title, desc, tech], i) => (
        <button
          key={title}
          className="work reveal"
          onClick={() => {
            select(i);
            dialog.current?.showModal();
            dialog.current?.scrollTo(0, 0);
          }}
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty(
              "--x",
              Math.min(b.width - 180, Math.max(180, e.clientX - b.left + 170)) +
                "px",
            );
            e.currentTarget.style.setProperty("--y", e.clientY - b.top + "px");
          }}
        >
          <small>0{i + 1}</small>
          <span>
            <strong>{title}</strong>
            {desc}
            <small>{tech}</small>
          </span>
          <span className="view">
            View Project <ArrowUpRight />
          </span>
          <span aria-hidden className="preview">
            <Preview i={i} />
          </span>
        </button>
      ))}
      <dialog
        ref={dialog}
        aria-label="Project details"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <article>
          <button
            aria-label="Close project"
            className="close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3>{name}</h3>
          <small>{stack}</small>
          <p>{detail}</p>
          <div className="links">
            {url && <NewTabLink href={url}>View live ↗</NewTabLink>}
            {repo && <NewTabLink href={git + "/" + repo}>GitHub ↗</NewTabLink>}
          </div>
          <Preview i={id} />
          {id === 0 && (
            <>
              <video
                controls
                muted
                playsInline
                src={asset + "demo.mp4"}
                aria-label="Pune Startup Arena walkthrough"
              />
              {["Startup directory", "Job listings"].map((alt, j) => (
                <img key={alt} alt={alt} src={asset + (j + 1) + ".webp"} />
              ))}
            </>
          )}
        </article>
      </dialog>
    </section>
  );
}
const fieldIcons = [UserRound, Mail, Tag, MessageSquare];

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const form = formRef.current!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const fields = Array.from(form.querySelectorAll<HTMLElement>(".field"));
      const events = new AbortController();
      const options = { signal: events.signal };
      const entrance = gsap.from(fields, {
        paused: true, opacity: 0.15, y: 46, rotationX: -32,
        transformPerspective: 850, duration: 0.85, stagger: 0.11,
        ease: "power3.out", clearProps: "opacity,transform",
      });
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          entrance.play();
          observer.disconnect();
        }
      });
      observer.observe(form);
      form.addEventListener("focusin", () => entrance.progress(1), options);
      fields.forEach((field) => {
        const light = field.querySelector<HTMLElement>(".light")!;
        const panel = field.querySelector<HTMLElement>(".panel")!;
        const follow = { duration: 0.38, ease: "power3.out" };
        const x = gsap.quickTo(light, "x", follow);
        const y = gsap.quickTo(light, "y", follow);
        gsap.set(panel, { transformPerspective: 900 });
        const tilt = gsap.quickTo(panel, "rotationY", follow);
        const lift = gsap.quickTo(panel, "rotationX", follow);
        const reset = () => { tilt(0); lift(0); };
        field.addEventListener("pointermove", (e) => {
          if (e.pointerType !== "mouse") return;
          const rect = field.getBoundingClientRect();
          const dx = e.clientX - rect.left;
          const dy = e.clientY - rect.top;
          x(dx);
          y(dy);
          if (!field.matches(":focus-within")) {
            tilt((dx / rect.width - 0.5) * 5);
            lift((0.5 - dy / rect.height) * 9);
          }
        }, options);
        field.addEventListener("pointerleave", reset, options);
        field.addEventListener("focusin", reset, options);
      });
      return () => { observer.disconnect(); events.abort(); };
    });
    return () => media.revert();
  }, []);

  const [status, set] = useState("");
  return (
    <section id="contact">
      <div className="reveal">
        <h2>
          Let's build
          <br />
          something useful.
        </h2>
        <p>
          Tell me what you want to build or fix, your timeline and your budget.
        </p>
        <NewTabLink className="cta" href={upwork}>
          Hire me on Upwork <ArrowUpRight />
        </NewTabLink>
        <div className="links">
          <NewTabLink href="#message">Send a brief ↓</NewTabLink>
          <NewTabLink href={git}>GitHub ↗</NewTabLink>
          <NewTabLink href="https://www.linkedin.com/in/rahul-kumar-16b085207/">
            LinkedIn ↗
          </NewTabLink>
          <NewTabLink href={"mailto:" + email}>Email ↗</NewTabLink>
        </div>
      </div>
      <form
        ref={formRef}
        id="message"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget,
            data = new FormData(form);
          if ([...data.values()].some((v) => !String(v).trim()))
            return set("Please complete every field.");
          if (status.startsWith("Sending")) return;
          set("Sending…");
          const timer = window.setTimeout(() => {
            set(
              "Sending… This is taking longer than usual. Please keep this page open.",
            );
          }, 10000);
          try {
            data.append("_subject", "Portfolio — " + data.get("subject"));
            const res = await fetch("https://formsubmit.co/ajax/" + email, {
              method: "POST",
              headers: { Accept: "application/json" },
              body: data,
              signal: AbortSignal.timeout(120000),
            });
            const result = await res.json();
            if (
              !res.ok ||
              String(result.success) !== "true" ||
              /activat|confirm your email/i.test(result.message)
            )
              throw Error();
            set("Thanks! Your message was submitted.");
            form.reset();
          } catch {
            set("Delivery couldn’t be confirmed. Please email me directly.");
          } finally {
            window.clearTimeout(timer);
          }
        }}
      >
        {["Name", "Email", "Subject", "Message"].map((label, index) => {
          const Icon = fieldIcons[index];
          return (
          <label key={label} className="field">
            <span className="panel">
              <span className="light" aria-hidden="true" />
              <span className="caption"><Icon size={18} aria-hidden="true" />{label}</span>
              <Check className="tick" size={20} aria-hidden="true" />
            {label === "Message" ? (
              <textarea required name="message" rows={4} />
            ) : (
              <input
                required
                name={label.toLowerCase()}
                type={label === "Email" ? "email" : "text"}
              />
            )}
            </span>
          </label>
          );
        })}
        <button className="cta" disabled={status.startsWith("Sending")}>
          Send message <ArrowUpRight />
        </button>
        <div role="status">{status}</div>
        <NewTabLink href={"mailto:" + email}>{email}</NewTabLink>
      </form>
      <footer>
        © {new Date().getFullYear()} Rahul Kumar
        <NewTabLink href="#home">Back to top ↑</NewTabLink>
      </footer>
    </section>
  );
}
export default function Page() {
  useEffect(setupMotion, []);
  const [open, toggle] = useState(false),
    [current, mark] = useState("Home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll(".reveal,h2,.base span,.offers h3")
      .forEach((el) => observer.observe(el));
    const scroll = () =>
      mark(
        nav
          .filter(
            (n) =>
              document.getElementById(n.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.4,
          )
          .pop() || "Home",
      );
    scroll();
    window.addEventListener("scroll", scroll);
    const move = (e: PointerEvent) => {
      if (
        e.pointerType !== "mouse" ||
        matchMedia("(prefers-reduced-motion:reduce)").matches
      )
        return;
      document.documentElement.style.setProperty(
        "--shift",
        12 * (e.clientX / innerWidth - 0.5) + "px",
      );
      document.querySelectorAll<HTMLElement>(".cta").forEach((el) => {
        const r = el.getBoundingClientRect(),
          x = e.clientX - r.left - r.width / 2,
          y = e.clientY - r.top - r.height / 2;
        el.style.translate =
          Math.abs(x) < r.width / 2 && Math.abs(y) < 32
            ? x * 0.08 + "px " + y * 0.18 + "px"
            : "0px";
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <NewTabLink
          href="#home"
          className="brand"
          onClick={() => toggle(false)}
        >
          RK<b>.</b>
        </NewTabLink>
        <nav className={open ? "open" : ""}>
          {nav.map((n) => (
            <NewTabLink
              key={n}
              href={"#" + n.toLowerCase()}
              aria-current={current === n ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {n}
            </NewTabLink>
          ))}
        </nav>
        <NewTabLink className="resume" href={asset + "resume.pdf"}>
          Resume <ArrowUpRight size={17} />
        </NewTabLink>
        <button
          className="menu"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section id="home">
          <div className="intro">
            <div className="available">Available for freelance projects</div>
            <h1>
              {["Rahul Kumar", "Freelance", "Web Developer"].map((s, i) => (
                <span key={s}>
                  <em>
                    {s}
                    {i !== 1 && <b>.</b>}
                  </em>
                </span>
              ))}
            </h1>
            <p>
              I build web apps, connect APIs and speed up databases. At TCS, I
              cut device search time from five minutes to 1–2 seconds.
            </p>
            <div className="actions">
              <NewTabLink className="cta" href={upwork}>
                Hire me on Upwork <ArrowUpRight />
              </NewTabLink>
              <NewTabLink className="cta secondary" href="#works">
                View work <ArrowDown />
              </NewTabLink>
            </div>
          </div>
          <div className="portrait">
            <div className="photo">
              <img src={asset + "rahul.webp"} alt="Rahul Kumar" />
            </div>
            {["java", "spring", "docker", "nodejs", "postgresql"].map((n) => (
              <div key={n} className={"logo " + n}>
                <img src={asset + n + ".svg"} alt={n} />
              </div>
            ))}
          </div>
          <div className="base">
            <div>
              {[
                "Backend Engineering",
                "Java & Spring Boot",
                "API Development",
                "Cloud & Distributed Systems",
              ].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <NewTabLink href="#services">
              Scroll down <ArrowDown size={17} />
            </NewTabLink>
          </div>
        </section>
        <section id="services">
          <h2>How I can help.</h2>
          <div className="offers">
            <article className="reveal">
              <b>01</b>
              <h3>Web apps &amp; MVPs</h3>
              <p>
                Launch a first version your customers can use, from a searchable
                directory to a booking portal with sign-in and an admin
                dashboard.
              </p>
            </article>
            <article className="reveal">
              <b>02</b>
              <h3>API integrations</h3>
              <p>
                Skip the manual data entry. I connect your tools so a new order
                can update stock and alert your team automatically.
              </p>
            </article>
            <article className="reveal">
              <b>03</b>
              <h3>Performance fixes</h3>
              <p>
                I trace slow pages back to API calls and database queries, fix
                the bottleneck and show you the before-and-after timings.
              </p>
            </article>
          </div>
          <NewTabLink className="cta discuss" href="#contact">
            Discuss your project <ArrowRight />
          </NewTabLink>
          <h2>A little about me.</h2>
          <div className="split reveal">
            <small>Pune, India</small>
            <div>
              <h3>
                I build backend systems that teams can rely on and maintain.
              </h3>
              <p>
                At TCS, I work on the WIRE platform. I like tracing slow
                requests from the API down to the database, finding repeated
                work and making the results easier to test.
              </p>
              <p>
                Outside work, I explore algorithms and automation, build
                developer tools and map Pune’s startup community.
              </p>
              <small>
                B.Tech in Computer Science & Engineering · Kamla Nehru Institute
                of Technology · 2020–2024
              </small>
            </div>
          </div>
          <h3>Technical expertise.</h3>
          {expertise.map(([category, items, icon], i) => (
            <div className="skill reveal" key={category}>
              {icon ? (
                <img src={asset + icon + ".svg"} alt="" />
              ) : i === 3 ? (
                <Cloud />
              ) : (
                <Terminal />
              )}
              <strong>{category}</strong>
              {items}
            </div>
          ))}
        </section>
        <Works />
        <section id="experience">
          <h2>Where I've been.</h2>
          <div className="timeline reveal">
            <div className="split">
              <small>Aug 2024 — Present</small>
              <div>
                <h3>Tata Consultancy Services</h3>
                <strong>Software Engineer / RPA Developer</strong>
                <p>
                  On WIRE, I cut device searches from about five minutes to 1–2
                  seconds with three PostgreSQL partial indexes and parallel ECU
                  lookups. Removing duplicates reduced enrichment calls from 200
                  to 50.
                </p>
                <p>
                  I built eight REST APIs for Hot Request, added email
                  notifications and audit triggers, and raised test coverage
                  from 45% to 80% with JUnit and Mockito.
                </p>
                <small>
                  Java · Spring Boot · Docker · Azure Container Apps · GitHub
                  Actions
                </small>
              </div>
            </div>
            <div className="split">
              <small>Sep — Dec 2024</small>
              <div>
                <h3>BeanBytes</h3>
                <strong>Frontend Developer Intern</strong>
                <p>
                  I built React interfaces with Material UI and Ant Design and
                  connected them to REST APIs.
                </p>
              </div>
            </div>
          </div>
          <h3>Certifications.</h3>
          {[
            ["Claude Certified Developer – Foundations", "ClaudeCertified"],
            ["REST API (Intermediate)", "rest"],
            ["React (Basic)", "react"],
            ["SQL (Basic)", "sql"],
          ].map(([s, file]) => (
            <NewTabLink
              className="cert reveal"
              href={asset + file + ".pdf"}
              key={file}
            >
              {s}
              <ArrowUpRight />
            </NewTabLink>
          ))}
        </section>
        <Contact />
      </main>
    </>
  );
}
