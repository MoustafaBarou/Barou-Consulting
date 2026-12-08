import type { NextConfig } from "next";

/**
 * De gratis AI-agentgids draait als n8n-workflow. Via deze rewrite is de
 * volledige funnel (landingspagina, aanmelding, bedankpagina en de gids zelf)
 * bereikbaar onder barouconsulting.nl/gids, terwijl n8n het werk doet.
 */
const GIDS_ORIGIN =
  "https://barouconsulting.app.n8n.cloud/webhook/ai-agent-gids";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/gids", destination: GIDS_ORIGIN },
      { source: "/gids/:path*", destination: `${GIDS_ORIGIN}/:path*` },
    ];
  },
};

export default nextConfig;
