import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-7xl font-bold tracking-tighter text-muted-foreground/80 sm:text-9xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Sorry, the page you are looking for doesn't exist or has been removed.
      </p>

      <Button nativeButton={false} className="group mt-8" render={<Link href="/" />}>
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to Home
      </Button>
    </div>
  );
}

export default NotFound