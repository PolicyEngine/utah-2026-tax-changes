import { createRequire } from 'node:module';
import { expect, it } from 'vitest';

const nextConfig = createRequire(__filename)('../next.config.js');

it('redirects direct visits to the production Vercel host to policyengine.org', async () => {
  const publicUrl = 'https://www.policyengine.org/us/utah-2026-tax-changes';
  const directVisit = {
    permanent: true,
    has: [
      {
        type: 'header',
        key: 'x-forwarded-host',
        value: 'policyengine-utah-2026-tax-changes\\.vercel\\.app',
      },
    ],
  };

  expect(nextConfig.redirects).toBeTypeOf('function');
  expect(await nextConfig.redirects()).toEqual([
    { source: '/', basePath: false, destination: publicUrl, ...directVisit },
    { source: '/', destination: publicUrl, ...directVisit },
    { source: '/:path*', destination: `${publicUrl}/:path*`, ...directVisit },
  ]);
});
