"use client";

import { useState } from "react";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "burak@yakan.dev";

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="border-t border-border/60 py-12"
    >
      <div className="sm:px-6">
        <div className="max-w-xl space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Get in touch
          </h2>
          <p className="text-pretty text-base sm:text-lg leading-relaxed text-muted-foreground">
            I&apos;m currently looking for a Summer 2027 Erasmus+ software engineering 
            internship in Europe, with a strong interest in frontend and full-stack development. 
            I'm excited to join a team where I can build real-world products and keep learning. 
            Whether you have an opportunity, a project idea, or just want to say hi, feel free to reach out.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">

          <Button
            nativeButton={false}
            render={<a href={`mailto:${email}`} />}
            className="gap-2"
          >
            <Mail className="size-4" />
            Say hello
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleCopyEmail}
            className="gap-2 font-mono text-xs sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="size-4 text-muted-foreground" />
                {email}
              </>
            )}
          </Button>
        
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <a
            href="https://github.com/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
            
          >
            GitHub
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
          </a>
          <a
            href="https://linkedin.com/in/burakyakan"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            LinkedIn
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://yakan.medium.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            Medium
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://dev.to/yakan"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            DEV.to
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="/Burak_Yakan_CV_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            CV
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection