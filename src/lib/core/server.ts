import { auth } from "@/lib/auth"; // path to your auth file
import { headers } from "next/headers";
import { toNextJsHandler } from "better-auth/next-js";
import { redirect } from "next/navigation";

export const getSession = async () => {
  return await auth.api.getSession({ headers: await headers() });
};

export const getToken = async () => {
  const session = await getSession();
  if (!session) redirect("/unauthorized");

  const { token } = await auth.api.getToken({ headers: await headers() });

  return token;
};

export const authFetch = async (api:string) => {
  const token = await getToken();
  const res = await fetch(api, {
    headers: { authorization: `Bearer ${token}` },
  });
  return res;
};


export const requireUser = async () => {
  const session = await getSession();
  const user = session?.user;
  if (!user) redirect("/unauthorized");

  return user;
};

export const requireRole = async (role: string) => {
  const user = await requireUser();
  if (user.role !== role) redirect("/unauthorized");

  return user;
};
