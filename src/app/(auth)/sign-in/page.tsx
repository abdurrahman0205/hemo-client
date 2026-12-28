"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, Globe } from "lucide-react";
import HemoLogo from "@/components/shared/HemoLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget)
    const userData = Object.fromEntries(formData.entries()) as {email: string, password: string};
    const email = formData.get("email");
    const password = formData.get("password");

    const { data, error } = await signIn.email({
      ...userData,
      callbackURL: '/'

    })
    toast.error(`${error?.message}`)

    console.log({ email, password });
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    // Wire up Better Auth signIn.social({ provider: "google" }) here
    console.log("Google sign in clicked");
  };

  return (
    <section className="AuthfullScreen flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <HemoLogo />
        </div>

        <Card className="overflow-hidden border-border bg-card pt-0 shadow-lg">
          <div className="bg-hemo-gradient h-1.5 w-full" />

          <CardHeader className="space-y-1.5 pb-4 pt-6 text-center">
            <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
              Welcome back
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Sign in to manage blood requests and donations
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    className="pl-9 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-hemo font-semibold text-white hover:bg-hemo-dark"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-border" />
              <span className="mx-3 shrink-0 text-xs text-muted-foreground">
                OR
              </span>
              <div className="flex-grow border-t border-border" />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              className="w-full gap-2 font-medium"
            >
              <Globe className="h-4 w-4 text-hemo dark:text-rose-400" />
              Continue with Google
            </Button>
          </CardContent>

          <Separator />

          <CardFooter className="justify-center py-4 text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="ml-1.5 font-semibold text-hemo transition hover:text-hemo-dark hover:underline dark:text-rose-400"
            >
              Register as a Donor
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export default SignInPage;
