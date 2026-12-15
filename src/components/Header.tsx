import Link from "next/link";
import { Button } from "./ui/button";
import { Download } from "lucide-react";

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-y-2.5 px-6 py-3 sm:h-14 sm:flex-nowrap sm:py-0">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-foreground transition-colors hover:text-muted-foreground"
        >
          Burak Yakan
        </Link>

        <Button
          variant="default"
          size="sm"
          className="sm:order-2 sm:ml-6"
          nativeButton={false}
          render={
            <a
              href="/Burak_Yakan_CV_EN.pdf"
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <Download className="h-3.5 w-3.5" />
          Download CV
        </Button>

        <nav className="order-3 flex w-full items-center justify-between border-t border-border/40 pt-2 text-sm text-muted-foreground sm:order-1 sm:ml-auto sm:w-auto sm:justify-start sm:gap-6 sm:border-none sm:pt-0">
          <Link href="/#about" className="transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-foreground">
            Projects
          </Link>
          <Link href="/blog" className="transition-colors hover:text-foreground">
            Blog
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;