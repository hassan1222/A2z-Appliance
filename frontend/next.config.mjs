/** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
//     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
//     formats: ['image/avif', 'image/webp'],
//     minimumCacheTTL: 31536000,
//     dangerouslyAllowSVG: true,
//     contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
//     domains: ['localhost', 'a2zappliance.com'],
//   },
//   webpack(config) {
//     config.module.rules.push({
//       test: /\.svg$/,
//       use: ['@svgr/webpack'],
//     });
//     return config;
//   },

//   headers: async () => {
//     return [
//       {
//         source: '/:all*(svg|jpg|png)',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'public, max-age=31536000, immutable',
//           },
//         ],
//       },
//     ];
//   },
// }

const nextConfig = {};

export default nextConfig
