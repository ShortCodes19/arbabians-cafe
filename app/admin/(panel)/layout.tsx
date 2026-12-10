"use client";

import { supabase } from "@/lib/supabase";
import {
  LogOutIcon,
  MenuIcon,
  MessageSquareIcon,
  ShoppingBagIcon,
  UtensilsIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/admin/orders", label: "Orders", icon: ShoppingBagIcon },
  { href: "/admin/items", label: "Items", icon: UtensilsIcon },
  { href: "/admin/feedback", label: "Feedback", icon: MessageSquareIcon },
];

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [checking, setChecking] = useState(true);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.replace("/admin/login");
        return;
      }
      setChecking(false);
    };

    void checkSession();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  if (checking) {
    return (
      <div className="h-dvh flex items-center justify-center">
        <div className="h-20 w-20 rounded-full border-t-espresso border-4 animate-spin border-l-cream border-b-cream border-r-cream" />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-vanilla">
      {/* hamburger button (phones only) */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="fixed left-4 top-4 z-20 rounded-full bg-espresso p-3 text-cream shadow-lg cursor-pointer md:hidden"
      >
        <MenuIcon size={22} />
      </button>

      {/* dark overlay behind the sidebar (phones only) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      {/* the sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-espresso text-cream transition-transform duration-300 md:w-60 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-6">
          <h2 className="font-heading text-2xl font-bold md:text-3xl">
            Admin Panel
          </h2>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="cursor-pointer md:hidden"
          >
            <XIcon size={24} />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-2 p-4">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 font-semibold transition-colors ${
                pathname.startsWith(href)
                  ? "bg-gold text-espresso"
                  : "hover:bg-coffee"
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="mt-auto flex items-center gap-2 rounded-2xl px-4 py-2 font-semibold cursor-pointer transition-colors hover:bg-coffee"
          >
            <LogOutIcon size={18} />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      <main className="px-5 pb-6 pt-20 md:ml-60 md:px-8 md:pt-8">
        {children}
      </main>
    </div>
  );
}
