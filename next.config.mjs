/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/downloads/moss-pillar-corner-clip.3mf",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Moss Pillar Corner Clip - AD5X PETG Supports.3mf"',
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

export default nextConfig
