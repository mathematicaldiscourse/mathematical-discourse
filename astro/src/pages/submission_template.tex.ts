import type { APIRoute } from 'astro';
import template from '../documents/submission_template.tex?raw';

// The template is versioned here rather than uploaded to WordPress, so an update is
// a reviewable commit. The URL and behaviour match the WordPress-backed aliases in
// `lib/mediaAlias.ts`: it renders inline in the browser rather than downloading.
// Served on request rather than prerendered: Vercel serves prerendered output as static
// files with its own content-type, which would turn this into a download.
export const prerender = false;

export const GET: APIRoute = () =>
  new Response(template, {
    status: 200,
    headers: {
      // Say the encoding explicitly so the browser doesn't guess and mangle any
      // non-ASCII in the template.
      'content-type': 'text/plain; charset=utf-8',
      'content-disposition': 'inline',
      'cache-control': 'public, max-age=3600, s-maxage=86400',
    },
  });
