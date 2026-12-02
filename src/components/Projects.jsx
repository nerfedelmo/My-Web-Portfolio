import { useState, useEffect, useRef } from "react";
import { projects } from "../data/projects";
import FadeIn from "./FadeIn";
import LightboxModal from "./LightboxModal";
import {
  FolderGit2Icon,
  GithubIcon,
  ExternalLinkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./Icons";

function ProjectMediaViewer({ project, onOpenLightbox, aspectClass = "aspect-video", imgPadding = "p-2" }) {
  const { title, thumbnail, isCarousel, carouselImages } = project;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isCarousel || isPaused || !carouselImages?.length) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isCarousel, isPaused, carouselImages]);

  const images = isCarousel ? carouselImages : [thumbnail];
  const activeImage = images[currentSlide] || thumbnail;

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex justify-center items-center cursor-pointer group/media`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={() => onOpenLightbox(images, currentSlide, title)}
    >
      <img
        src={activeImage}
        alt={title}
        className={`w-full h-full object-contain ${imgPadding} transition-transform duration-500 group-hover/media:scale-[1.03]`}
      />

      {/* Carousel controls */}
      {isCarousel && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
            }}
            aria-label="Previous image"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover/media:opacity-100 transition-opacity hover:bg-black/80 cursor-pointer"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide((prev) => (prev + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white opacity-0 group-hover/media:opacity-100 transition-opacity hover:bg-black/80 cursor-pointer"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            {images.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentSlide(dotIdx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  currentSlide === dotIdx ? "w-4 bg-cyan-400" : "bg-white/60 hover:bg-white"
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>
        </>
      )}

      <span className="absolute top-2.5 right-2.5 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-sm opacity-0 group-hover/media:opacity-100 transition-opacity pointer-events-none">
        Click to Zoom
      </span>
    </div>
  );
}

function ProjectActions({ githubUrl, liveUrl, statusLabel }) {
  if (!githubUrl && !liveUrl && !statusLabel) return null;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {githubUrl ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="glow-button inline-flex items-center gap-2 text-xs sm:text-sm font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2 rounded-xl transition-all"
        >
          <GithubIcon className="w-4 h-4" />
          GitHub Repository
        </a>
      ) : statusLabel ? (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 italic">
          {statusLabel}
        </span>
      ) : null}

      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl transition-colors shadow-xs"
        >
          Visit Website
          <ExternalLinkIcon className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpenLightbox }) {
  const { title, description, tags, githubUrl, liveUrl } = project;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group flex flex-col rounded-3xl overflow-hidden p-5 sm:p-6 shadow-xs hover:border-cyan-500/40 hover:shadow-md transition-all duration-300 h-full">
      <ProjectMediaViewer project={project} onOpenLightbox={onOpenLightbox} />

      {/* Content */}
      <div className="mt-5 flex flex-col grow">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <div className="w-12 h-0.5 bg-cyan-600 dark:bg-cyan-400 rounded-full mt-2.5 mb-1" />
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed font-normal">
          {description}
        </p>

        {/* Tech Stack Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300/70 dark:border-slate-700/60"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
          <ProjectActions githubUrl={githubUrl} liveUrl={liveUrl} statusLabel={project.statusLabel} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [lightbox, setLightbox] = useState({ isOpen: false, images: [], initialIndex: 0, title: "" });
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef([]);

  useEffect(() => {
    let rafId = null;

    const updateActiveProject = () => {
      rafId = null;
      const viewportCenter = window.innerHeight * 0.5;
      let closestIdx = 0;
      let minDistance = Infinity;

      panelRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.height === 0) return;
        const elCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveProject);
      }
    };

    const observer = new IntersectionObserver(scheduleUpdate, {
      threshold: [0, 0.2, 0.4, 0.6, 0.8, 1],
    });

    panelRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    updateActiveProject();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    document.addEventListener("scroll", scheduleUpdate, { capture: true, passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      document.removeEventListener("scroll", scheduleUpdate, { capture: true });
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenLightbox = (imgs, idx, title) => {
    setLightbox({
      isOpen: true,
      images: Array.isArray(imgs) ? imgs : [imgs],
      initialIndex: idx || 0,
      title,
    });
  };

  const scrollToProject = (index) => {
    const target = panelRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <div className="max-w-7xl mx-auto py-16 px-4 sm:px-8 lg:px-20">
      <FadeIn>
        <div className="flex items-center gap-3 mb-8 lg:mb-12">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-400">
            <FolderGit2Icon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              Featured Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Projects
            </h2>
          </div>
        </div>
      </FadeIn>

      {/* Mobile & Tablet (< lg): Card Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
        {projects.map((project, index) => (
          <FadeIn key={index} delay={index * 120} threshold={0.05} className="h-full">
            <ProjectCard project={project} onOpenLightbox={handleOpenLightbox} />
          </FadeIn>
        ))}
      </div>

      {/* Desktop (lg+): Sticky Left Details + Scrolling Right Showcase */}
      <div className="hidden lg:flex items-start gap-8 xl:gap-12">
        {/* Left Sticky Column */}
        <div className="w-[32%] xl:w-[33%] shrink-0 sticky top-24">
          <div key={activeIndex} className="project-swap-in">
            <h3 className="text-2xl xl:text-3xl font-black text-slate-900 dark:text-white leading-tight">
              {activeProject.title}
            </h3>
            <div className="w-14 h-0.5 bg-cyan-600 dark:bg-cyan-400 rounded-full mt-3" />

            <p className="text-sm xl:text-base text-slate-700 dark:text-slate-300 mt-4 leading-relaxed font-normal">
              {activeProject.description}
            </p>

            {/* Stack Metadata */}
            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                Tech Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeProject.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5">
              <ProjectActions
                githubUrl={activeProject.githubUrl}
                liveUrl={activeProject.liveUrl}
                statusLabel={activeProject.statusLabel}
              />
            </div>
          </div>

          {/* Interactive Project Switcher / Quick-Jump List */}
          <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Quick Jump
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {activeIndex + 1} / {projects.length}
              </span>
            </div>
            <div className="space-y-1">
              {projects.map((proj, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => scrollToProject(idx)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-left transition-all duration-200 cursor-pointer border-l-2 ${
                      isCurrent
                        ? "border-cyan-600 dark:border-cyan-400 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-white font-semibold shadow-2xs"
                        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold tabular-nums shrink-0 ${
                        isCurrent ? "text-cyan-600 dark:text-cyan-400" : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs truncate">{proj.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3">
            Click any panel to inspect screenshots
          </p>
        </div>

        {/* Right Scrolling Showcase Panels */}
        <div className="flex-1 min-w-0 space-y-12 pb-16">
          {projects.map((project, index) => {
            const isFocused = index === activeIndex;
            const panelLabel = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : project.title;

            return (
              <div
                key={project.title}
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                data-project-index={index}
                className="min-h-[68vh] flex flex-col justify-center"
              >
                <div className="relative">
                  {/* Subtle Ambient Glow Behind Active Panel */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-sky-500/10 to-indigo-500/20 blur-2xl transition-opacity duration-500 ${
                      isFocused ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div
                    className={`relative bg-white dark:bg-slate-900 rounded-3xl border p-2.5 transition-all duration-500 ${
                      isFocused
                        ? "border-cyan-500/40 shadow-lg dark:shadow-black/40 opacity-100"
                        : "border-slate-200 dark:border-slate-800 shadow-xs opacity-55 hover:opacity-95"
                    }`}
                  >
                    {/* Minimal Window Chrome */}
                    <div className="flex items-center justify-between px-2.5 pb-2.5 mb-2 border-b border-slate-200/70 dark:border-slate-800/70">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate max-w-xs">
                        {panelLabel}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <ProjectMediaViewer
                      project={project}
                      onOpenLightbox={handleOpenLightbox}
                      aspectClass="aspect-[16/10]"
                      imgPadding="p-0"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Carousel Navigation */}
      <LightboxModal
        isOpen={lightbox.isOpen}
        images={lightbox.images}
        initialIndex={lightbox.initialIndex}
        title={lightbox.title}
        onClose={() => setLightbox({ isOpen: false, images: [], initialIndex: 0, title: "" })}
        maxWidth="max-w-6xl"
      />
    </div>
  );
}
