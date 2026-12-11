
"use client";

import { useRouter } from "next/navigation";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { clearTokens } from "@/lib/auth";
import { CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: true });

  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8FD]">
        <p className="text-sm font-medium text-[#174A8B]">
          Verifying session...
        </p>
      </div>
    );
  }

  const handleLogout = () => {
    clearTokens();
    router.push(CONFIG.ROUTES.LOGIN);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F4F8FD]">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full bg-[#DCEBFA] opacity-70" />

      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#FFF0DE] opacity-70" />

      <div className="relative z-10 mx-auto max-w-6xl px-8 py-10">

        {/* HEADER */}
        <header className="flex items-center justify-between border-b border-[#DCEBFA] pb-5">

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#174A8B]">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your account and activities.
            </p>
          </div>

          <Button
            onClick={handleLogout}
            className="rounded-full bg-[#FF922E] px-7 text-white shadow-sm transition hover:bg-[#E87918]"
          >
            Logout
          </Button>

        </header>

        {/* WELCOME CARD */}
        <section className="mt-10">

          <Card className="overflow-hidden rounded-2xl border border-[#DCEBFA] bg-white shadow-[0_4px_20px_rgba(57,134,207,0.08)]">

            <CardHeader className="bg-gradient-to-r from-[#174A8B] to-[#3986CF] px-8 py-8">

              <CardTitle className="text-2xl font-bold text-white">
                Welcome back!
              </CardTitle>

              <p className="mt-2 text-sm text-blue-100">
                It's great to have you here.
              </p>

            </CardHeader>

            <CardContent className="px-8 py-8">

              <p className="text-sm leading-7 text-gray-500">
                You are authenticated. Your active JWT session is stored in LocalStorage.
              </p>

            </CardContent>

          </Card>

        </section>

      </div>

    </main>
  );
}
