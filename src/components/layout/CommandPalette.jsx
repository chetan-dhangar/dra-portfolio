import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  FileText,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import SocialIcon from "@/components/ui/SocialIcon";
import { blogs } from "@/data/blogs";
import { navItems } from "@/data/nav";
import { profile, socials } from "@/data/profile";
import { useTheme } from "@/hooks/context";
import { useModal } from "@/hooks/useModal";
import { useSectionNav } from "@/hooks/useSectionNav";
import { spring } from "@/lib/utils";

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors data-[selected-true]:bg-muted data-[selected-true]:text-foreground data-[highlighted-true]:bg-accent data-[highlighted-true]:text-foreground";

export default function CommandPalette({ open, onOpenChange }) {
  const navigate = useNavigate();
  const go = useSectionNav();
  const { theme, toggle } = useTheme();
  useModal(open, () => onOpenChange(false));

  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange((o) => !o);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [onOpenChange]);

  const run = (action) => {
    onOpenChange(false);
    setTimeout(action, 220);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[12vh]">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Menu"
            initial={{ opacity: 0, scale: 0.94, y: -16, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, y: -8, filter: "blur(8px)" }}
            transition={spring}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-black/30"
          >
            <Command label="Command Menu" loop className="w-full">
              <div className="flex flex-col">
                <div className="flex items-center gap-3 border-b px-4">
                  <Search
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Command.Input
                    autoFocus
                    placeholder="Search sections, posts, and actions"
                    className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground focus-visible:outline-none"
                  />
                  <kbd className="rounded-md border bg-muted px-1.5 text-muted-foreground">
                    Esc
                  </kbd>
                </div>
                <Command.List
                  data-lenis-prevent
                  className="max-h-[min(60vh,420px)] overflow-y-auto overscroll-contain p-2"
                >
                <Command.Empty className="py-6 text-center text-sm">
                  No results. Try a section name or a blog post.
                </Command.Empty>

                <Command.Group heading="Goto">
                  <Command.Item
                    className={itemClass}
                    onSelect={() => run(() => go("home"))}
                  >
                    <Hash className="size-4" aria-hidden="true" />
                    Home
                  </Command.Item>
                  {navItems.map((item) => (
                    <Command.Item
                      key={item.id}
                      className={itemClass}
                      onSelect={() => run(() => go(item.id))}
                    >
                      <Hash className="size-4" aria-hidden="true" />{" "}
                      {item.label}
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Blog">
                  {blogs.map((post) => (
                    <Command.Item
                      key={post.slug}
                      value={post.title}
                      keywords={[
                        post.slug,
                        post.excerpt,
                        ...post.tags,
                        ...post.content.map((block) => block.text),
                      ]}
                      className={itemClass}
                      onSelect={() =>
                        run(() =>
                          navigate(`/blog/${post.slug}`, {
                            viewTransition: true,
                          }),
                        )
                      }
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      <span className="truncate">{post.title}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Actions">
                  <Command.Item
                    className={itemClass}
                    onSelect={() => run(() => toggle())}
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun className="size-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <Moon className="size-4" aria-hidden="true" />
                      </>
                    )}
                    Switch to {theme === "dark" ? "light" : "dark"} theme
                  </Command.Item>
                  <Command.Item
                    className={itemClass}
                    onSelect={() =>
                      run(() => navigator.clipboard?.writeText(profile.email))
                    }
                  >
                    Copy email address
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Socials">
                  {socials.map((s) => (
                    <Command.Item
                      key={s.id}
                      className={itemClass}
                      onSelect={() => run(() => window.open(s.href, "_blank", "noopener,noreferrer"))}
                    >
                      <SocialIcon  id={s.id} className="size-3.5 -rotate-45" aria-hidden="true" />
                      <span className="flex-1">{s.label}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Command.Item>
                  ))}
                </Command.Group>
                </Command.List>

                <div className="flex items-center justify-center border-t px-4 py-2.5 text-xs text-muted-foreground">
                  <span>Use arrow keys to move. Enter to select.</span>
                  <span className="mx-2">⌘K to toggle</span>
                </div>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
