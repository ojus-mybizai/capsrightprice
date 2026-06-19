/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produce a fully static site in `out/` (plain HTML/CSS/JS) — ideal for
  // hosting on Netlify static hosting with no server runtime required.
  output: "export",
  // next/image optimization needs a server; disable it for static export.
  images: { unoptimized: true },
  // Emit folder-style URLs (/about/ -> /about/index.html) so static hosts
  // resolve routes reliably.
  trailingSlash: true,
};

export default nextConfig;
