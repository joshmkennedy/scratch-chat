/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/downloads/mushroom-grinder-by-fenrix.zip",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Mushroom Grinder by FenriX.zip"',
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
