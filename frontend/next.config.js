/** @type {import('next').NextConfig} */
const nextConfig = {
  // Força HTTPS em produção
  // async redirects() {
  //   return [
  //     {
  //       source: '/:path*',
  //       has: [
  //         {
  //           type: 'host',
  //           value: 'localhost',
  //         },
  //       ],
  //       destination: 'https://localhost:3000/:path*',
  //       permanent: true,
  //     },
  //   ];
  // },
};

module.exports = nextConfig;
