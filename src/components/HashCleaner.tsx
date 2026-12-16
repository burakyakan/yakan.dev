"use client";

import { useEffect } from "react";

function HashCleaner() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    }
  }, []);

  return null;
}

export default HashCleaner