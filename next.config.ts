import type { NextConfig } from 'next';

// On Vercel the libSQL client is loaded at runtime with createRequire, so it
// must be kept external and traced into the Node server bundle by hand.
// The Cloudflare Workers build on Freebuff Sites uses D1 and never loads it.
const isVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = isVercel
  ? {
      serverExternalPackages: ['@libsql/client'],
      outputFileTracingIncludes: {
        '/*': [
          './node_modules/@libsql/**/*',
          './node_modules/libsql/**/*',
          './node_modules/@neon-rs/**/*',
          './node_modules/detect-libc/**/*',
          './node_modules/js-base64/**/*',
          './node_modules/promise-limit/**/*',
          './node_modules/ws/**/*'
        ]
      }
    }
  : {};

export default nextConfig;
