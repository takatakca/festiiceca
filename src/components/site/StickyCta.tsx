import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 lg:hidden">
      <Link
        to="/billets"
        className="surface-frost flex items-center justify-center rounded-md bg-primary/95 py-4 text-sm font-bold uppercase text-primary-foreground glow"
      >
        Choisir mes billets
      </Link>
    </div>
  );
}
