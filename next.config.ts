import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "www.reuters.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "www.tbsnews.net" },
      { protocol: "https", hostname: "ecdn.dhakatribune.net" },
      { protocol: "https", hostname: "www.unicef.org" },
      { protocol: "https", hostname: "www.swisscontact.org" },
      { protocol: "https", hostname: "www.thedailystar.net" },
      { protocol: "https", hostname: "www.shutterstock.com" },
      { protocol: "https", hostname: "thefe-bd.sgp1.cdn.digitaloceanspaces.com" },
      { protocol: "https", hostname: "static.bonikbarta.com" },
      { protocol: "https", hostname: "dgikh81ssvyrj.cloudfront.net" },
    ],
  },
};

export default nextConfig;
