const defaultSiteUrl = "https://agreenexpectation.com";

function normalizeSiteUrl(value: string | undefined): string {
  const trimmed = value?.trim();

  if (!trimmed) {
    return defaultSiteUrl;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  return withProtocol.replace(/\/+$/, "");
}

export const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL,
);

export const businessName = "A Green Expectation";
export const businessPhoneDisplay = "(972) 347-2040";
export const businessPhoneE164 = "+19723472040";
export const businessEmail = "hello@agreenexpectation.com";

export const businessDescription =
  "Eco-conscious pressure washing and exterior cleaning for homes and businesses in Prosper, Frisco, McKinney, Little Elm, The Colony, Plano, and Allen.";

export const serviceAreas = [
  "Frisco",
  "Prosper",
  "McKinney",
  "Little Elm",
  "The Colony",
  "Plano",
  "Allen",
] as const;

