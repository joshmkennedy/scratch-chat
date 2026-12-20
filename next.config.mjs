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
      ["/downloads/Moss_AD5X_PETG.gcode", "Moss_AD5X_PETG.gcode"],
      [
        "/downloads/moss-pillar-corner-clip.3mf",
        "Moss Pillar Corner Clip - AD5X PETG Supports.3mf",
      ],
    ].map(([source, filename]) => ({
      source,
      headers: [
        {
          key: "Content-Disposition",
          value: `attachment; filename="${filename}"`,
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
    }));
  },
};

export default nextConfig;
