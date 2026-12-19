"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowDownToLine } from "lucide-react";
import { handleSectionClick } from "@/lib/scroll";
import { ThemeToggle } from "@/components/ThemeToggle";

function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-y-2.5 px-6 py-3 sm:grid sm:h-14 sm:grid-cols-[1fr_auto_1fr] sm:py-0">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-muted-foreground sm:justify-self-start"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          Burak Yakan
        </Link>

        <nav className="order-3 flex w-full items-center justify-between border-t border-border/40 pt-2 text-sm text-muted-foreground sm:order-2 sm:w-auto sm:justify-center sm:gap-6 sm:border-none sm:pt-0">
          <Link
            href="/#about"
            className="transition-colors hover:text-foreground"
            onClick={handleSectionClick("about", pathname)}
          >
            About
          </Link>
          <Link
            href="/#projects"
            className="transition-colors hover:text-foreground"
            onClick={handleSectionClick("projects", pathname)}
          >
            Projects
          </Link>
          <Link
            href="/blog"
            className="transition-colors hover:text-foreground"
          >
            Blog
          </Link>
          <Link
            href="/#contact"
            className="transition-colors hover:text-foreground"
            onClick={handleSectionClick("contact", pathname)}
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:order-3 sm:justify-self-end sm:gap-4">
          <ThemeToggle />
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <Button
            variant="default"
            size="sm"
            className="group h-7.5 gap-1.5 px-3 text-[13px]"
            nativeButton={false}
            render={
              <a
                href="/Burak_Yakan_CV_EN.pdf"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <ArrowDownToLine className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-px" />
            Download CV
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;