"use client";

import { FlowButton } from "@/components/ui/flow-button";
import { animate } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { NauviWordmark } from "./nauvi-brand";
import { applicationCategories, applications, taskGroups } from "./cinematic-content";
import { spanplafonds } from "./case-links";
import s from "./cinematic.module.css";
import cookieStyles from "./cookie-consent.module.css";

const services = [
  { title: "Een taak kiezen", links: [
    { label: "AI-advies", href: "/werkwijze#advies" },
    { label: "Onze werkwijze", href: "/werkwijze" },
  ] },
  { title: "Werk uit handen geven", links: [
    { label: "AI-agents & automatisering", href: "/agents" },
    { label: "Bedrijfskennis doorzoeken", href: "/platform" },
    { label: "Koppelingen op maat", href: "/platform#koppelingen" },
  ] },
  { title: "Zelf aan de slag", links: [
    { label: "AI-opleidingen", href: "/ai-opleidingen" },
    { label: "Probeer de demo", href: "/platform#mogelijkheden" },
  ] },
];

const dropdowns = [
  { id: "toepassingen", label: "Toepassingen" },
  { id: "diensten", label: "Diensten" },
];

const navLinks = [
  ...(spanplafonds.status === "published" ? [{ label: "Cases", href: "/cases" }] : []),
  { label: "Werkwijze", href: "/werkwijze" },
  { label: "Over Nauvi", href: "/over-nauvi" },
  { label: "Contact", href: "/contact" },
];

const allTasks = `Alle ${applications.length} toepassingen`;
const announcements = [
  { title: "AI voor bouwbedrijven", action: "Bekijk de voorbeelden", href: "/toepassingen" },
  { title: "Nauvi Company Brain", action: "Ontdek het platform", href: "/platform" },
];

const demo = { title: "Je bedrijfskennis doorzoeken", action: "Probeer de demo", href: "/platform#bedrijfskennis" };

function MenuContent({ tasks, pathname }: { tasks: boolean; pathname: string }) {
  if (!tasks) return (
    <div className={s.menuGroups}>
      {services.map(group => <div key={group.title}>
        <strong className={s.menuHeading}>{group.title}</strong>
        {group.links.map(({ href, label }) => <MenuLink key={href} href={href} prefetch={false} className={s.menuItem} aria-current={pathname === href ? "page" : undefined}>
          {label}<ArrowRight size={16} aria-hidden="true" />
        </MenuLink>)}
      </div>)}
    </div>
  );

  return (
    <div className={s.taskMenu}>
      <Link className={s.menuAll} href="/toepassingen" prefetch={false}>{allTasks} <ArrowRight size={16} aria-hidden="true" /></Link>
      <div className={s.menuGroups}>
        {taskGroups.map(group => <div key={group.id}>
          <a className={s.menuHeading} href={`/toepassingen#${group.id}`}>{group.label}<ArrowRight size={19} aria-hidden="true" /></a>
          {group.tasks.map(({ slug, menuLabel }) => {
            const href = `/toepassingen/${slug}`;
            return <Link key={slug} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined} className={s.menuItem}>
              {menuLabel}<ArrowRight size={16} aria-hidden="true" />
            </Link>;
          })}
        </div>)}
      </div>
      {spanplafonds.status === "published" && (
        <Link href={spanplafonds.href} prefetch={false} className={s.menuCase}>
          <Image src={spanplafonds.poster} width={68} height={38} alt="" />
          Case over spanplafonds · 3 min <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

type HeaderTone = "overlay" | "dark" | "light";

function MenuLink({ href, prefetch, ...props }: ComponentProps<"a"> & { href: string; prefetch?: boolean }) {
  return href.includes("#") ? <a href={href} {...props} /> : <Link href={href} prefetch={prefetch} {...props} />;
}

export function CinematicNav({ onBooking, overlay }: { onBooking: () => void; overlay: boolean }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [notice, setNotice] = useState(0);
  const notices = home ? announcements : [pathname === "/toepassingen" ? demo : announcements[0]];
  const currentNotice = home ? notice : 0;
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuReady, setMenuReady] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [tone, setTone] = useState<HeaderTone>(overlay ? "overlay" : "light");
  const [stripVisible, setStripVisible] = useState(true);
  const [stripReturned, setStripReturned] = useState(false);
  const header = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const hovered = useRef<string | null>(null);
  const focusRequest = useRef<string | null>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    let scrollFrame = 0;
    let idleTimer: number | undefined;
    let previousY = window.scrollY;
    let returning = false;

    function updateHeader() {
      if (!bar.current || !strip.current) return;
      const stripHeight = strip.current.offsetHeight;
      const y = Math.max(0, window.scrollY);
      const returned = y >= stripHeight && returning;
      const navBottom = Math.max(stripHeight - y, returned ? stripHeight : 0) + bar.current.offsetHeight + 2;
      const surface = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-tone]")).findLast(section => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= navBottom && bottom > navBottom;
      });
      const surfaceTone = surface?.dataset.navTone;
      if (surfaceTone === "overlay" && !home && y > stripHeight) setTone("dark");
      else setTone(surfaceTone === "overlay" || surfaceTone === "dark" ? surfaceTone : "light");
      setStripReturned(returned);
      setStripVisible(y < stripHeight || returned);
    }

    function revealStrip() {
      returning = true;
      updateHeader();
    }

    function onScroll() {
      window.clearTimeout(idleTimer);
      const y = Math.max(0, window.scrollY);
      if (y < previousY - 2) returning = true;
      if (y > previousY + 2 && !strip.current?.contains(document.activeElement)) returning = false;
      previousY = y;
      if (!returning) idleTimer = window.setTimeout(revealStrip, 580);
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(updateHeader);
    }

    const close = () => {
      window.clearTimeout(hoverTimer.current);
      hovered.current = null;
      focusRequest.current = null;
      setMobileOpen(false);
      setExpanded(null);
    };
    // Cache both desktop heights before interaction. Switching panels only
    // changes the CSS target, even mid-transition or after a font resize.
    const menu = nav.current;
    const sizes = new ResizeObserver(entries => {
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).dataset.dropdown;
        const height = entry.borderBoxSize[0].blockSize;
        menu?.style.setProperty(`--${id}-height`, `${height}px`);
      }
    });
    const updateLayout = () => {
      sizes.disconnect();
      if (desktop.matches) {
        menu?.querySelectorAll("[data-dropdown]").forEach(panel => sizes.observe(panel, { box: "border-box" }));
      }
      setMobile(!desktop.matches);
      close();
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    updateLayout();
    setMenuReady(true);
    updateHeader();
    if (window.scrollY >= (strip.current?.offsetHeight ?? 0)) idleTimer = window.setTimeout(revealStrip, 580);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateHeader);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", updateLayout);
    return () => {
      window.clearTimeout(hoverTimer.current);
      window.clearTimeout(idleTimer);
      window.cancelAnimationFrame(scrollFrame);
      sizes.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateHeader);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", updateLayout);
    };
  }, [pathname, home]);

  useEffect(() => {
    if (!home || !stripVisible) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!reducedMotion.matches && !document.hidden && !strip.current?.matches(":hover, :focus-within")) {
        setNotice(current => (current + 1) % announcements.length);
      }
    }, 6500);
    return () => window.clearInterval(timer);
  }, [home, stripVisible]);

  useEffect(() => {
    if (expanded && focusRequest.current === expanded) {
      focusRequest.current = null;
      document.querySelector<HTMLElement>(`#nav-menu-${expanded} a`)?.focus({ preventScroll: mobile });
    }
    const menu = nav.current;
    if (!mobile || !expanded || !menu || !menu.scrollTop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      menu.scrollTop = 0;
      return;
    }

    // WebKit can cancel a native smooth scroll while the previous accordion
    // shrinks. Follow its easing until the next heading is back in view.
    const scroll = animate(menu.scrollTop, 0, {
      duration: .28,
      ease: [.25, .75, .25, 1],
      onUpdate: value => { menu.scrollTop = value; },
    });
    const cancel = () => scroll.stop();
    menu.addEventListener("pointerdown", cancel, { once: true });
    menu.addEventListener("wheel", cancel, { passive: true, once: true });
    return () => {
      cancel();
      menu.removeEventListener("pointerdown", cancel);
      menu.removeEventListener("wheel", cancel);
    };
  }, [expanded, mobile]);

  function closeMenus() {
    window.clearTimeout(hoverTimer.current);
    focusRequest.current = null;
    hovered.current = null;
    setExpanded(null);
    setMobileOpen(false);
  }

  function queueMenu(id: string | null, delay: number) {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      hovered.current = id;
      setExpanded(id);
    }, delay);
  }

  function leaveDropdown(event: React.PointerEvent) {
    if (!mobileOpen && event.pointerType === "mouse") queueMenu(null, 70);
  }

  function book() {
    if (mobileOpen) menuButton.current?.focus();
    closeMenus();
    onBooking();
  }

  return (
    <header
      className={s.header}
      ref={header}
      data-tone={mobileOpen || expanded ? "light" : tone}
      data-menu-open={Boolean(expanded || mobileOpen)}
      data-strip-returned={stripReturned}
      onPointerEnter={() => window.clearTimeout(hoverTimer.current)}
      onPointerLeave={event => {
        if (!mobileOpen && event.pointerType === "mouse" && !header.current?.querySelector("[data-dropdown]:focus-within")) queueMenu(null, 140);
      }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (expanded) {
          document.getElementById(`nav-trigger-${expanded}`)?.focus();
          window.clearTimeout(hoverTimer.current);
          hovered.current = null;
          setExpanded(null);
        } else if (mobileOpen) {
          menuButton.current?.focus();
          closeMenus();
        }
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest("a")) closeMenus();
      }}
    >
      <div className={s.announcement} ref={strip} onPointerEnter={leaveDropdown} inert={!stripVisible} aria-hidden={!stripVisible}>
        {notices.map(({ title, action, href }, index) => (
          <MenuLink key={href} href={href} data-current={currentNotice === index} inert={currentNotice !== index} aria-hidden={currentNotice !== index}>
            <span>{title}</span><span>{action} <ArrowRight size={14} aria-hidden="true" /></span>
          </MenuLink>
        ))}
      </div>
      <div className={s.headerInner} ref={bar}>
        <Link className={s.headerLogo} onPointerEnter={leaveDropdown} href="/" aria-label="Nauvi startpagina"><NauviWordmark /></Link>
        <button type="button" ref={menuButton} className={s.menuButton} disabled={!menuReady}
          aria-expanded={mobileOpen} aria-controls="primary-nav" aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"}
          onClick={() => mobileOpen ? closeMenus() : setMobileOpen(true)}>
          <Menu size={23} aria-hidden="true" /><X size={23} aria-hidden="true" />
        </button>
        <nav
          ref={nav}
          className={s.primaryNav}
          id="primary-nav"
          data-open={mobileOpen}
          inert={mobile && !mobileOpen}
          aria-label="Hoofdnavigatie"
          style={{ "--panel-height": expanded ? `var(--${expanded}-height, 0px)` : "0px" } as CSSProperties}
        >
          <div className={s.navSurface} aria-hidden="true" data-open={Boolean(expanded)} />
          {dropdowns.map(({ id, label }) => {
            const open = expanded === id;
            return (
              <div key={id} className={s.navTrigger} onPointerEnter={event => {
                if (event.pointerType === "mouse" && !mobileOpen) queueMenu(id, 70);
              }}>
                <button type="button" id={`nav-trigger-${id}`} className={s.navChevron}
                  onFocus={event => { if (!mobileOpen && !open && event.currentTarget.matches(":focus-visible")) setExpanded(null); }}
                  aria-expanded={open} aria-controls={`nav-menu-${id}`}
                  onClick={event => {
                    window.clearTimeout(hoverTimer.current);
                    const openedByHover = event.detail > 0 && !mobileOpen && hovered.current === id;
                    setExpanded(open && !openedByHover ? null : id);
                    hovered.current = null;
                  }}
                  onKeyDown={event => {
                    if (event.key !== "ArrowDown") return;
                    event.preventDefault();
                    window.clearTimeout(hoverTimer.current);
                    if (open) document.querySelector<HTMLElement>(`#nav-menu-${id} a`)?.focus();
                    else { focusRequest.current = id; setExpanded(id); }
                  }}>
                  {label}<ChevronDown size={15} aria-hidden="true" />
                </button>
                <div className={s.navDropdown} id={`nav-menu-${id}`} inert={!open} aria-hidden={!open} data-open={open} data-dropdown={id}
                  onPointerEnter={() => window.clearTimeout(hoverTimer.current)}>
                  <div className={s.dropdownBody}>
                    <MenuContent tasks={id === "toepassingen"} pathname={pathname} />
                  </div>
                </div>
              </div>
            );
          })}
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
              onPointerEnter={leaveDropdown}
              onFocus={() => { if (!mobileOpen) setExpanded(null); }}>
              {label}
            </Link>
          ))}
          <div className={s.headerActions} onPointerEnter={leaveDropdown}>
            <FlowButton text="Plan een kennismaking" onClick={book} onDark={tone !== "light" && !expanded && !mobileOpen} />
          </div>
        </nav>
        <noscript><Link href="/contact">Plan een kennismaking</Link></noscript>
      </div>
    </header>
  );
}

export function CinematicFooter({ onBooking, onCookieSettings }: { onBooking: () => void; onCookieSettings: () => void }) {
  return (
    <footer className={s.footer} id="demo" data-nav-tone="dark">
      <div className={s.footerMain}>
        <div className={s.footerIntro}>
          <Link href="/" className={s.footerLogo} aria-label="Nauvi startpagina"><NauviWordmark tone="dark" /></Link>
          <p>Welke taak wil jij uit handen geven?</p>
          <button className={s.lightButton} type="button" onClick={onBooking}>Plan een kennismaking <ArrowUpRight size={14} aria-hidden="true" /></button>
          <small>© {new Date().getFullYear()} Nauvi</small>
        </div>
        <nav aria-label="Oplossingen">
          <strong>Oplossingen</strong>
          <Link href="/platform">Company Brain</Link>
          <Link href="/agents">Nauvi Agents</Link>
          <Link href="/platform#koppelingen">Koppelingen op maat</Link>
          <Link href="/werkwijze">Werkwijze</Link>
        </nav>
        <nav aria-label="Toepassingen">
          <strong>Toepassingen</strong>
          {applicationCategories.map(({ id, label }) => <Link key={id} href={`/toepassingen#${id}`}>{label}</Link>)}
        </nav>
        <nav aria-label="Nauvi">
          <strong>Nauvi</strong>
          <Link href="/over-nauvi">Over ons</Link>
          <Link href="/careers">Werken bij Nauvi</Link>
          <Link href="/#vragen">Veelgestelde vragen</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <button type="button" className={cookieStyles.footerButton} onClick={onCookieSettings}>Cookie-instellingen</button>
        </nav>
      </div>
      <div className={s.footerWordmark} aria-hidden="true"><NauviWordmark tone="dark" /></div>
    </footer>
  );
}
