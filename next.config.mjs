/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/petg",
        destination: "/downloads/Moss_AD5X_PETG.gcode",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/downloads/Moss_AD5X_PETG.gcode",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Moss_AD5X_PETG.gcode"',
          },
          {
            key: "Content-Type",
            value: "application/octet-stream",
          },
          {
            key: "Cache-Control",
            value: "no-store",
          },
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
