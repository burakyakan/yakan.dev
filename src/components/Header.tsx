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
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-y-2.5 px-6 py-3 sm:h-14 sm:flex-nowrap sm:py-0">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-muted-foreground"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          Burak Yakan
        </Link>

        <Button
          variant="default"
          size="sm"
          className="sm:order-2 sm:ml-6 gap-2 group"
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

        <nav className="order-3 flex w-full items-center justify-between border-t border-border/40 pt-2 text-sm text-muted-foreground sm:order-1 sm:ml-auto sm:w-auto sm:justify-start sm:gap-6 sm:border-none sm:pt-0">
          <Link href="/#about" className="transition-colors hover:text-foreground" onClick={handleSectionClick("about", pathname)}>
            About
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-foreground" onClick={handleSectionClick("projects", pathname)}>
            Projects
          </Link>
          <Link href="/blog" className="transition-colors hover:text-foreground">
            Blog
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground" onClick={handleSectionClick("contact", pathname)}>
            Contact
          </Link>
        </nav>
        <ThemeToggle></ThemeToggle>
      </div>
    </header>
  );
}

export default Header;