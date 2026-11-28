const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteUrl = new URL(configuredUrl || "https://nowshen.com");

export const siteName = "Nowshen Anjuman Khan";
