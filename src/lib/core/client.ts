// Public (can be used in Client or Server Components)
export const getDataNP = async (endpoint: string) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL ?? "";
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const res = await fetch(`${baseUrl}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
};

// Private (use only in Server Components / server.ts)
export const getData = async (endpoint: string) => {
  const baseUrl = process.env.BASE_API_URL ?? "";
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const res = await fetch(`${baseUrl}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
};
