"use client";

import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Hide the main site header and footer for admin pages
    const header = document.getElementById("header");
    const footer = document.getElementById("site-footer");
    if (header) header.style.display = "none";
    if (footer) footer.style.display = "none";

    // Remove top padding from main since header is hidden
    const main = document.querySelector("main");
    if (main) main.style.paddingTop = "0";

    return () => {
      if (header) header.style.display = "";
      if (footer) footer.style.display = "";
      if (main) main.style.paddingTop = "";
    };
  }, []);

  return <>{children}</>;
}
