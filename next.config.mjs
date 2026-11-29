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
      {
        // Stored gzip-compressed to fit GitHub's file limit; browsers decode the download.
        source: "/downloads/Boromir_AD5X_PLA.gcode",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Boromir_AD5X_PLA.gcode"',
          },
          {
            key: "Content-Type",
            value: "application/octet-stream",
          },
          {
            key: "Content-Encoding",
            value: "gzip",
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
