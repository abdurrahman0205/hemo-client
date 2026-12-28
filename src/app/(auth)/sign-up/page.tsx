"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, UploadCloud, Globe, Link as LinkIcon } from "lucide-react";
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
import { signUp } from "@/lib/auth-client";
import { toast } from "sonner";
import { redirect } from "next/navigation";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const MOCK_DISTRICTS = [
  { id: "1", name: "Dhaka" },
  { id: "2", name: "Tangail" },
  { id: "3", name: "Chattogram" },
];

const MOCK_UPAZILAS = [
  { id: "101", district_id: "1", name: "Dhanmondi" },
  { id: "102", district_id: "1", name: "Mirpur" },
  { id: "201", district_id: "2", name: "Tangail Sadar" },
  { id: "202", district_id: "2", name: "Mirzapur" },
  { id: "301", district_id: "3", name: "Panchlaish" },
];

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#161013]";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [avatarMode, setAvatarMode] = useState<"url" | "file">("url");
  const [avatarName, setAvatarName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const filteredUpazilas = MOCK_UPAZILAS.filter(
    (u) => u.district_id === selectedDistrict
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries()) as { name: string, email: string, password: string };
    console.log('Data before sub', userData);
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirm_password") || "");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const {data, error} = await signUp.email({
      ...userData,
      callbackURL: '/'
    })

    if (data?.user.email) {
      toast.success(`Successfully created account.`)
      redirect('/')
    }

    console.log('Data after sub', data);
    toast.error(`${error?.message}`)
    console.log('Error after sub',error);


    setLoading(true);
    console.log(Object.fromEntries(formData.entries()));
    setLoading(false);
  };

  const handleGoogleSignUp = async () => {
    console.log("Google sign up clicked");
  };

  return (
    <section className="AuthfullScreen flex min-h-screen w-full items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-6 flex justify-center">
          <HemoLogo />
        </div>

        <Card className="overflow-hidden border-border bg-card pt-0 shadow-lg">
          <div className="bg-hemo-gradient h-1.5 w-full" />

          <CardHeader className="space-y-1.5 pb-4 pt-6 text-center">
            <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
              Create your donor account
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Join Hemo to respond to urgent blood requests near you
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Abdur Rahman"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={avatarMode === "url" ? "avatarUrl" : "avatar"}>
                      Profile Photo{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        (Optional)
                      </span>
                    </Label>
                    <div className="inline-flex rounded-md border border-border bg-muted/40 p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setAvatarMode("url")}
                        className={`rounded px-2 py-0.5 font-medium transition ${avatarMode === "url"
                            ? "bg-background text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        URL
                      </button>
                      <button
                        type="button"
                        onClick={() => setAvatarMode("file")}
                        className={`rounded px-2 py-0.5 font-medium transition ${avatarMode === "file"
                            ? "bg-background text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                          }`}
                      >
                        File
                      </button>
                    </div>
                  </div>

                  {avatarMode === "url" ? (
                    <div className="relative">
                      <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="avatarUrl"
                        name="avatarUrl"
                        type="url"
                        placeholder="https://example.com/photo.jpg"
                        className="pl-9"
                      />
                    </div>
                  ) : (
                    <label
                      htmlFor="avatar"
                      className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-dashed border-input px-3 text-sm text-muted-foreground transition hover:border-hemo/60 hover:text-foreground"
                    >
                      <UploadCloud className="h-4 w-4 shrink-0 text-hemo dark:text-rose-400" />
                      <span className="truncate">
                        {avatarName || "Choose an image file"}
                      </span>
                      <input
                        id="avatar"
                        name="avatar"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                          setAvatarName(e.target.files?.[0]?.name || "")
                        }
                      />
                    </label>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    required
                    defaultValue=""
                    className={selectClassName}
                  >
                    <option value="" disabled>
                      Select blood group
                    </option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="district">District</Label>
                  <select
                    id="district"
                    name="district"
                    required
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className={selectClassName}
                  >
                    <option value="" disabled>
                      Select district
                    </option>
                    {MOCK_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="upazila">Upazila</Label>
                  <select
                    id="upazila"
                    name="upazila"
                    required
                    defaultValue=""
                    disabled={!selectedDistrict}
                    className={selectClassName}
                  >
                    <option value="" disabled>
                      Select upazila
                    </option>
                    {filteredUpazilas.map((u) => (
                      <option key={u.id} value={u.name}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      required
                      className="pr-10"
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

                <div className="space-y-2">
                  <Label htmlFor="confirm_password">Confirm Password</Label>
                  <Input
                    id="confirm_password"
                    name="confirm_password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-xs font-medium text-[#B91C1C] dark:bg-red-950/40 dark:text-rose-300">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-hemo font-semibold text-white hover:bg-hemo-dark"
              >
                {loading ? "Creating account..." : "Register as a Donor"}
              </Button>
            </form>

            <div className="relative flex items-center py-1">
              <div className="grow border-t border-border" />
              <span className="mx-3 shrink-0 text-xs text-muted-foreground">
                OR
              </span>
              <div className="grow border-t border-border" />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignUp}
              className="w-full gap-2 font-medium"
            >
              <Globe className="h-4 w-4 text-hemo dark:text-rose-400" />
              Continue with Google
            </Button>
          </CardContent>

          <Separator />

          <CardFooter className="justify-center py-4 text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="ml-1.5 font-semibold text-hemo transition hover:text-hemo-dark hover:underline dark:text-rose-400"
            >
              Sign In
            </Link>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
};

export default SignUpPage;
