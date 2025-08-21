/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",              // build a static site
  images: { unoptimized: true }  // required for export with next/image
};
module.exports = nextConfig;
