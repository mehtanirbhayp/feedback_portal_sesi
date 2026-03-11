"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const SESSION_KEY = "sesi_portal_unlocked";
const PUBLIC_PATHS = ["/", "/admin"];

export default function SessionGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    if (PUBLIC_PATHS.includes(pathname)) {
      setAllowed(true);
      return;
    }
    const unlocked = typeof window !== "undefined" && localStorage.getItem(SESSION_KEY);
    if (unlocked) {
      setAllowed(true);
    } else {
      setAllowed(false);
      router.replace("/");
    }
  }, [pathname, router]);

  if (allowed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400 text-sm">Loading...</div>
      </div>
    );
  }
  if (!allowed) return null;
  return <>{children}</>;
}
