/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Cache Turbopack de build désactivé : restauré par Vercel d'un déploiement à l'autre,
    // il casse la résolution des polices next/font (« Module not found … font/google/font »).
    turbopackFileSystemCacheForBuild: false,
  },
  // Les images et ressources de marque sont servies depuis /public.
};

export default nextConfig;
