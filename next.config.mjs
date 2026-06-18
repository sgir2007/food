/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 以下の配列の中にプレビューURLのドメインを追加します
  allowedDevOrigins: [
    "172.16.15.178",
    "localhost"
  ],
}

export default nextConfig