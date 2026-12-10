"use client";

import { FloatingInput } from "@/components/Inputs";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { BiArrowBack, BiSolidLogInCircle } from "react-icons/bi";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        router.replace("/admin/orders");
      }
    };

    void checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      router.push("/admin/orders");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-dvh flex-col p-10">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-3xl font-bold text-espresso md:text-4xl">
          Admin Login
        </h2>
        <Link href="/" className="flex items-center gap-2 underline">
          <BiArrowBack />
          <span>Home Page</span>
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-xl bg-cream shadow-espresso shadow-lg p-6"
        >
          <BiSolidLogInCircle className="mb-6" size={50} />
          <FloatingInput
            label="Email"
            name="email"
            type="email"
            required
            className="mb-3"
            onChange={(e) => setEmail(e.target.value)}
          />
          <FloatingInput
            label="Password"
            name="password"
            type="password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="mt-3 text-sm font-medium text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-lg bg-espresso px-4 py-3 text-sm font-semibold text-gold transition-colors hover:bg-coffee focus:outline-none focus:ring-2 focus:ring-gold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
