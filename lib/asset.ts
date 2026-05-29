// Prefix a public asset path with the deploy base path (set in CI for GitHub
// Pages). Plain <img src="/foo"> tags are NOT rewritten by Next's basePath, so
// every static asset URL goes through this helper.
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
