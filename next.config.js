/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Local product photography only; no remote image hosts are allowed.
    remotePatterns: [],
    // Our palette and lash tray artwork is hand-authored SVG served from /public.
    // Nothing user-supplied is ever optimised here, and the sandbox CSP keeps
    // any embedded script inert.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

module.exports = nextConfig;
