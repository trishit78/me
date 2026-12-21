const productionOrigin = "https://trishit.netlify.app";

function httpOrigin(value: string | undefined) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol === "https:" || url.protocol === "http:") return url.origin;
}

export const siteOrigin =
  httpOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
  httpOrigin(process.env.URL) ??
  productionOrigin;

export function siteUrl(path = "/") {
  return new URL(path, siteOrigin).href;
}

export const personId = siteUrl("/#person");
export const websiteId = siteUrl("/#website");

export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Trishit Bhowmik’s engineering portfolio",
};
