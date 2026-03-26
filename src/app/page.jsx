"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Brain,
  Code,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  Smartphone,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Reveal } from "@/components/animated/Reveal.jsx";
import { ProjectCard } from "@/components/animated/ProjectCard.jsx";

const SECTIONS = ["home", "about", "skills", "projects", "resume", "contact"];
const RESUME_PATH = "/umairResume.pdf";
const CONTACT_LINKS = {
  email: "mailto:umairzafar236@gmail.com",
  linkedin: "https://www.linkedin.com/in/umair236",
  github: "https://github.com/umairzafar01",
};

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const skills = useMemo(
    () => ({
      "Core": ["JavaScript", "Python", "Java", "SQL"],
      "Web": ["Next.js", "React", "Tailwind CSS", "Node.js"],
      "AI/ML": ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas"],
      "Data": ["PostgreSQL", "MongoDB", "ETL", "Dashboards"],
      "Mobile": ["React Native", "Flutter"],
      "Tools": ["Git", "Docker", "Firebase", "AWS"],
    }),
    [],
  );

  const projects = useMemo(
    () => [
      {
        title: "Nutritionist Website",
        description:
          "A clean, conversion-focused website for a nutritionist with service sections, testimonials, and a contact flow optimized for mobile.",
        technologies: ["Next.js", "Tailwind CSS", "Shadcn UI", "Vercel"],
        category: "Web Development",
        highlights: ["Responsive", "SEO-ready"],
        github: "",
        demo: "",
      },
      {
        title: "Barcode Generator",
        description:
          "A fast barcode generator that creates scannable barcodes from user input with downloadable output and simple UX.",
        technologies: ["Next.js", "React", "Tailwind CSS"],
        category: "Utility Tool",
        highlights: ["Instant", "Downloadable"],
        github: "",
        demo: "",
      },
    ],
    [],
  );

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const section of SECTIONS) {
        const el = document.getElementById(section);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="fixed top-0 w-full bg-slate-950/75 backdrop-blur border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-3">
            <button
              onClick={() => scrollToSection("home")}
              className="text-base sm:text-lg font-semibold tracking-tight text-white text-left"
            >
              <span className="text-blue-400">Muhammad</span> Umair Rana
            </button>

            <div className="hidden md:flex items-center gap-7">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm transition-colors ${
                    activeSection === section
                      ? "text-blue-300"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {section}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("projects")}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Hire me
              </Button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="text-slate-300 hover:text-white"
                aria-label="Open menu"
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {isMenuOpen ? (
            <div className="md:hidden pb-3">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-900 border border-slate-800 rounded-lg">
                {SECTIONS.map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="block w-full text-left px-3 py-2 capitalize text-slate-300 hover:text-white hover:bg-slate-800 rounded-md"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </nav>

      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 pt-24 sm:pt-20"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.25),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.18),transparent_55%)]" />
        </div>

        <div className="text-center max-w-4xl mx-auto">
          <Reveal>
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl mx-auto mb-8 flex items-center justify-center shadow-lg shadow-blue-500/10">
              <span className="text-xl sm:text-2xl font-bold">MUR</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-5">
              Building clean products with
              <span className="text-blue-400"> AI</span>, data, and modern web.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              BS Computer Science student focused on AI/ML, Data Science, and full-stack
              development. I ship fast, readable, and user-friendly interfaces with strong
              fundamentals.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 text-base w-full sm:w-auto"
              >
                View Projects
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-slate-700 text-slate-200 hover:bg-slate-900 px-8 py-5 text-base w-full sm:w-auto"
              >
                Contact
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="about" className="py-16 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
              About
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <Reveal>
              <Card className="bg-slate-900/60 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-blue-300">What I do</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-300 leading-relaxed space-y-4">
                  <p>
                    I build modern, performant web experiences and work on AI/ML projects
                    that turn messy data into useful outcomes.
                  </p>
                  <p>
                    My focus is shipping clean UI, solid architecture, and measurable
                    results (speed, usability, conversions).
                  </p>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.05}>
              <Card className="bg-slate-900/60 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-blue-300">Interests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-slate-200">
                  <div className="flex items-center gap-3">
                    <Brain className="text-blue-400" size={22} />
                    <span>AI/ML engineering and applied machine learning</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Database className="text-emerald-400" size={22} />
                    <span>Data science, analytics, dashboards</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Code className="text-purple-400" size={22} />
                    <span>Full‑stack web apps with Next.js</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Smartphone className="text-orange-400" size={22} />
                    <span>Mobile apps and cross‑platform UI</span>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="skills" className="py-16 sm:py-20 px-4 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-14">
              Skills
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, list], idx) => (
              <Reveal key={category} delay={idx * 0.03}>
                <Card className="bg-slate-950/40 border-slate-800">
                  <CardHeader>
                    <CardTitle className="text-slate-100">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {list.map((s) => (
                        <Badge
                          key={s}
                          variant="secondary"
                          className="bg-slate-800 text-slate-200"
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-16 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
              Projects
            </h2>
            <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
              A few recent builds. I can share code and demos if you provide links.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="resume" className="py-16 sm:py-20 px-4 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Resume</h2>
            <p className="text-slate-300 mb-10">
              You can view or download my complete resume below.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <Card className="bg-slate-950/40 border-slate-800 max-w-md mx-auto">
              <CardContent className="p-6 sm:p-8">
                <div className="text-center space-y-2">
                  <p className="text-xl font-semibold">Muhammad Umair Rana</p>
                  <p className="text-slate-400">Resume & CV (PDF)</p>
                  <Button asChild className="bg-blue-600 hover:bg-blue-700 w-full mt-5">
                    <a href={RESUME_PATH} target="_blank" rel="noreferrer" download>
                      Download Resume
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Contact</h2>
            <p className="text-slate-300 mb-10">
              Send me a message and I’ll respond quickly.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            <Reveal>
              <a href={CONTACT_LINKS.email} aria-label="Send email to Muhammad Umair Rana">
                <Card className="h-full bg-slate-900/60 border-slate-800 hover:border-blue-400/60 transition-colors">
                  <CardContent className="p-6 text-center">
                    <Mail size={28} className="text-blue-400 mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-slate-400 text-sm break-all">umairzafar236@gmail.com</p>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
            <Reveal delay={0.05}>
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Open LinkedIn profile"
              >
                <Card className="h-full bg-slate-900/60 border-slate-800 hover:border-blue-400/60 transition-colors">
                  <CardContent className="p-6 text-center">
                    <Linkedin size={28} className="text-blue-400 mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">LinkedIn</h3>
                    <p className="text-slate-400 text-sm break-all">linkedin.com/in/umair236</p>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <a
                href={CONTACT_LINKS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Open GitHub profile"
              >
                <Card className="h-full bg-slate-900/60 border-slate-800 hover:border-blue-400/60 transition-colors">
                  <CardContent className="p-6 text-center">
                    <Github size={28} className="text-blue-400 mx-auto mb-3" />
                    <h3 className="font-semibold mb-1">GitHub</h3>
                    <p className="text-slate-400 text-sm break-all">github.com/umairzafar01</p>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 border-t border-slate-800 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Muhammad Umair Rana. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

