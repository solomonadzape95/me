"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { trackDatabuddy } from "@/lib/analytics";

type Slug = { slug: string; name: string };

type Props = {
  projects: Slug[];
};

const PAGES: { label: string; href: string }[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "projects", href: "/projects" },
  { label: "videos", href: "/videos" },
  { label: "blog", href: "/blog" },
];

const applyTheme = (theme: "light" | "dark") => {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#111110" : "#eae8e3");
  }
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* ignore */
  }
};

const ITEM_CLASS =
  "cmdk-item flex items-center justify-between gap-4 rounded-[8px] px-3 py-2 cursor-pointer transition-colors duration-100";

export const CommandPalette = ({ projects }: Props) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    const onOpen = () => setOpen(true);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    // Defer so the dialog closes cleanly before we navigate.
    setTimeout(fn, 0);
  };

  const openExternal = (href: string) =>
    run(() => window.open(href, "_blank", "noreferrer"));

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      shouldFilter
      className="flex flex-col overflow-hidden"
      overlayClassName="cmdk-overlay fixed inset-0 z-[59]"
      contentClassName="cmdk-dialog fixed left-1/2 top-[16vh] z-[60] w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-[14px] font-mono text-sm outline-none"
    >
      <Command.Input
        autoFocus
        placeholder="search pages, projects, actions…"
        className="cmdk-input w-full bg-transparent px-4 py-3.5 text-[0.9rem] outline-none"
      />
      <Command.List className="max-h-[58vh] overflow-y-auto p-1.5">
        <Command.Empty className="px-4 py-8 text-center text-(--color-ink-soft)">
          nothing matches.
        </Command.Empty>

        <Command.Group heading="pages" className="cmdk-group pb-1">
          {PAGES.map((p) => (
            <Command.Item
              key={p.href}
              value={`page ${p.label}`}
              onSelect={() => run(() => router.push(p.href))}
              className={ITEM_CLASS}
            >
              <span>{p.label}</span>
              <span className="cmdk-hint text-[0.76rem] tracking-[0.03em]">
                {p.href}
              </span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="projects" className="cmdk-group pb-1">
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              value={`project ${p.slug} ${p.name}`}
              onSelect={() => run(() => router.push(`/projects/${p.slug}`))}
              className={ITEM_CLASS}
            >
              <span>{p.name}</span>
              <span className="cmdk-hint text-[0.76rem] tracking-[0.03em]">
                /projects/{p.slug}
              </span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="actions" className="cmdk-group pb-1">
          <Command.Item
            value="action theme light"
            onSelect={() => run(() => applyTheme("light"))}
            className={ITEM_CLASS}
          >
            theme — light
          </Command.Item>
          <Command.Item
            value="action theme dark"
            onSelect={() => run(() => applyTheme("dark"))}
            className={ITEM_CLASS}
          >
            theme — dark
          </Command.Item>
          <Command.Item
            value="action search projects"
            onSelect={() => run(() => router.push("/projects?focus=search"))}
            className={ITEM_CLASS}
          >
            search projects
          </Command.Item>
          <Command.Item
            value="action filter web projects"
            onSelect={() => run(() => router.push("/projects?type=web"))}
            className={ITEM_CLASS}
          >
            show web projects
          </Command.Item>
          <Command.Item
            value="action filter desktop projects"
            onSelect={() => run(() => router.push("/projects?type=desktop"))}
            className={ITEM_CLASS}
          >
            show desktop projects
          </Command.Item>
          <Command.Item
            value="action filter browser extension projects"
            onSelect={() => run(() => router.push("/projects?type=extension"))}
            className={ITEM_CLASS}
          >
            show browser extensions
          </Command.Item>
          <Command.Item
            value="action filter onchain projects"
            onSelect={() => run(() => router.push("/projects?type=onchain"))}
            className={ITEM_CLASS}
          >
            show onchain projects
          </Command.Item>
          <Command.Item
            value="action about solenoid name story"
            onSelect={() =>
              run(() => {
                router.push("/");
                window.setTimeout(
                  () => window.dispatchEvent(new Event("open-solenoid-story")),
                  350,
                );
              })
            }
            className={ITEM_CLASS}
          >
            about the name “solenoid”
          </Command.Item>
          <Command.Item
            value="action open resume pdf"
            onSelect={() => {
              trackDatabuddy("resume_opened", { source: "command_palette" });
              openExternal("/content/resume/resume.pdf");
            }}
            className={ITEM_CLASS}
          >
            open resume pdf
          </Command.Item>
          <Command.Item
            value="action open github"
            onSelect={() => {
              trackDatabuddy("contact_clicked", {
                channel: "github",
                source: "command_palette",
              });
              openExternal("https://github.com/solomonadzape95");
            }}
            className={ITEM_CLASS}
          >
            open github
          </Command.Item>
          <Command.Item
            value="action open x twitter"
            onSelect={() => {
              trackDatabuddy("contact_clicked", {
                channel: "x",
                source: "command_palette",
              });
              openExternal("https://x.com/0xsolenoid");
            }}
            className={ITEM_CLASS}
          >
            open x
          </Command.Item>
          <Command.Item
            value="action open discord"
            onSelect={() => {
              trackDatabuddy("contact_clicked", {
                channel: "discord",
                source: "command_palette",
              });
              openExternal("https://discord.com/users/1146837971375505428");
            }}
            className={ITEM_CLASS}
          >
            open discord
          </Command.Item>
          <Command.Item
            value="action open linkedin"
            onSelect={() => {
              trackDatabuddy("contact_clicked", {
                channel: "linkedin",
                source: "command_palette",
              });
              openExternal("https://www.linkedin.com/in/solomon-adzape/");
            }}
            className={ITEM_CLASS}
          >
            open linkedin
          </Command.Item>
          <Command.Item
            value="action email"
            onSelect={() =>
              run(() => {
                trackDatabuddy("contact_clicked", {
                  channel: "email",
                  source: "command_palette",
                });
                window.location.href = "mailto:adzapesolomon@gmail.com";
              })
            }
            className={ITEM_CLASS}
          >
            email me
          </Command.Item>
        </Command.Group>
      </Command.List>

      <div className="cmdk-footer flex items-center justify-between px-4 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.08em]">
        <span>↑↓ navigate</span>
        <span>↵ open</span>
        <span>esc close</span>
      </div>
    </Command.Dialog>
  );
};
