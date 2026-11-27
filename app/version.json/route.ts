// Build stamp for checking what is deployed: curl https://destucikal.site/version.json
// Values are inlined at build time from next.config.ts.
export function GET() {
  return Response.json(
    {
      version: process.env.APP_VERSION,
      commit: process.env.APP_COMMIT,
      dirty: process.env.APP_DIRTY === 'true',
      builtAt: process.env.APP_BUILT_AT,
    },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
  )
}
