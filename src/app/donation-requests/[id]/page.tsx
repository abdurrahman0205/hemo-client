"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Droplet,
  MapPin,
  Building2,
  Calendar,
  Clock,
  User,
  Mail,
  MessageSquareText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client"; // adjust path if yours differs

type RequestStatus = "pending" | "inprogress" | "done" | "canceled";

type DonationRequestDetails = {
  _id: string;
  recipientName: string;
  bloodGroup: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: RequestStatus;
  requesterName: string;
  requesterEmail: string;
  donorName?: string;
  donorEmail?: string;
  createdAt?: string;
};

const STATUS_CONFIG: Record<
  RequestStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "border-amber-500/30 bg-amber-500/15 text-amber-400",
  },
  inprogress: {
    label: "In Progress",
    className: "border-blue-500/30 bg-blue-500/15 text-blue-400",
  },
  done: {
    label: "Completed",
    className: "border-emerald-500/30 bg-emerald-500/15 text-emerald-400",
  },
  canceled: {
    label: "Canceled",
    className: "border-zinc-500/30 bg-zinc-500/15 text-zinc-400",
  },
};

export default function DonationRequestDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [request, setRequest] = useState<DonationRequestDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const apiBase = process.env.NEXT_PUBLIC_API_URL || "";

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function fetchRequestDetails() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${apiBase}/donation-requests/${id}`, {
          credentials: "include",
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "Donation request not found."
              : "Failed to load donation request details."
          );
        }

        const data = await res.json();
        setRequest(data?.data ?? data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading this request."
          );
        }
      } finally {
        setLoading(false);
      }
    }

    fetchRequestDetails();
    return () => controller.abort();
  }, [id, apiBase]);

  const handleOpenDonateModal = () => {
    if (!session?.user) {
      router.push("/login");
      return;
    }
    setActionError(null);
    setModalOpen(true);
  };

  const handleConfirmDonation = async () => {
    if (!request || !session?.user) return;

    setConfirming(true);
    setActionError(null);
    try {
      const res = await fetch(`${apiBase}/donation-requests/${request._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          status: "inprogress",
          donorName: session.user.name,
          donorEmail: session.user.email,
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        throw new Error(errBody?.message || "Could not confirm donation.");
      }

      const updated = await res.json().catch(() => null);
      setRequest((prev) =>
        prev
          ? {
            ...prev,
            ...(updated?.data ?? {}),
            status: "inprogress",
            donorName: session.user.name,
            donorEmail: session.user.email,
          }
          : prev
      );
      setModalOpen(false);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Failed to update request status."
      );
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0c080a] text-zinc-300">
        <div className="flex items-center gap-3 text-sm">
          <Loader2 className="h-5 w-5 animate-spin text-rose-500" />
          Loading donation request...
        </div>
      </main>
    );
  }

  if (error || !request) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0c080a] px-4 text-center text-zinc-100">
        <AlertCircle className="h-10 w-10 text-rose-500" />
        <h1 className="mt-4 text-xl font-semibold">Unable to Load Request</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          {error || "This donation request could not be found."}
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/donation-requests" />}
          variant="outline"
          className="mt-6 border-zinc-700 bg-transparent text-zinc-200 hover:bg-zinc-800"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Donation Requests
        </Button>
      </main>
    );
  }

  const statusMeta = STATUS_CONFIG[request.status] ?? STATUS_CONFIG.pending;

  return (
    <main className="min-h-screen bg-[#0c080a] text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/donation-requests"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-rose-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Donation Requests
        </Link>

        {/* Top Header Card */}
        <section className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-rose-950/60 bg-[#150e11] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-5">
            <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-rose-800/50 bg-rose-950/50 text-rose-400">
              <Droplet className="mb-0.5 h-5 w-5 fill-rose-500/30" />
              <span className="text-2xl font-bold tracking-tight text-white">
                {request.bloodGroup}
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium ${statusMeta.className}`}
                >
                  {statusMeta.label}
                </span>
                {request.createdAt && (
                  <span className="text-xs text-zinc-500">
                    Posted on {new Date(request.createdAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {request.recipientName}
              </h1>

              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-400">
                <MapPin className="h-4 w-4 shrink-0 text-rose-400" />
                {request.recipientUpazila}, {request.recipientDistrict}
              </p>
            </div>
          </div>

          {request.status === "pending" ? (
            <Button
              onClick={handleOpenDonateModal}
              className="w-full rounded-xl bg-rose-600 px-6 py-5 text-sm font-semibold text-white transition hover:bg-rose-500 sm:w-auto"
            >
              <Droplet className="mr-2 h-4 w-4" />
              Donate Blood
            </Button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-2.5 text-sm text-zinc-300">
              {request.status === "inprogress" || request.status === "done" ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <AlertCircle className="h-4 w-4 text-zinc-400" />
              )}
              <span>
                {request.status === "inprogress"
                  ? "A donor is already on the way"
                  : request.status === "done"
                    ? "Donation completed"
                    : "Request canceled"}
              </span>
            </div>
          )}
        </section>

        {/* Main 2-Column Content */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-rose-950/60 bg-[#150e11] p-6">
              <h2 className="text-lg font-semibold text-white">
                Donation Details
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-zinc-800/80 bg-[#0e090b] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    <Building2 className="h-3.5 w-3.5 text-rose-400" />
                    Hospital Name
                  </div>
                  <p className="mt-2 text-sm font-medium text-zinc-100">
                    {request.hospitalName}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-[#0e090b] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-rose-400" />
                    Full Address
                  </div>
                  <p className="mt-2 text-sm font-medium text-zinc-100">
                    {request.fullAddress}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-[#0e090b] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    <Calendar className="h-3.5 w-3.5 text-rose-400" />
                    Donation Date
                  </div>
                  <p className="mt-2 text-sm font-medium text-zinc-100">
                    {request.donationDate}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-[#0e090b] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
                    <Clock className="h-3.5 w-3.5 text-rose-400" />
                    Donation Time
                  </div>
                  <p className="mt-2 text-sm font-medium text-zinc-100">
                    {request.donationTime}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-rose-950/60 bg-[#150e11] p-6">
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-rose-400" />
                <h2 className="text-lg font-semibold text-white">
                  Message from Requester
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {request.requestMessage}
              </p>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-rose-950/60 bg-[#150e11] p-6">
              <h2 className="text-lg font-semibold text-white">
                Requester Info
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-800/40 bg-rose-950/40 text-rose-400">
                    <User className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Name</p>
                    <p className="truncate text-sm font-medium text-white">
                      {request.requesterName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-800/40 bg-rose-950/40 text-rose-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Email</p>
                    <p className="truncate text-sm font-medium text-white">
                      {request.requesterEmail}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-rose-950/60 bg-[#150e11] p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Quick Donor Reminders
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  Eat a light meal and drink plenty of water beforehand.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  Ensure at least 3–4 months have passed since your last donation.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  Confirm availability with the requester before traveling.
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </div>

      {/* Confirm Donation Modal */}
      {modalOpen && session?.user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-rose-900/60 bg-[#181013] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Confirm Blood Donation
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-2 text-sm text-zinc-400">
              Confirm your details below to accept this{" "}
              <span className="font-semibold text-rose-400">
                {request.bloodGroup}
              </span>{" "}
              donation request for{" "}
              <span className="font-medium text-white">
                {request.recipientName}
              </span>
              .
            </p>

            <div className="mt-5 space-y-3">
              <div>
                <label className="text-xs font-medium text-zinc-400">
                  Donor Name
                </label>
                <input
                  type="text"
                  readOnly
                  value={session.user.name || ""}
                  className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#0e090b] px-3 py-2 text-sm text-zinc-200"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-400">
                  Donor Email
                </label>
                <input
                  type="email"
                  readOnly
                  value={session.user.email || ""}
                  className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#0e090b] px-3 py-2 text-sm text-zinc-200"
                />
              </div>
            </div>

            {actionError && (
              <p className="mt-3 text-xs text-rose-400">{actionError}</p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setModalOpen(false)}
                className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                type="button"
                disabled={confirming}
                onClick={handleConfirmDonation}
                className="bg-rose-600 text-white hover:bg-rose-500"
              >
                {confirming ? "Confirming..." : "Confirm Donation"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
