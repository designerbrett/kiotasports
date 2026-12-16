import type { APIRoute } from 'astro';

// The site has two pages; list them here when pages are added.
const paths = ['/', '/about/'];

export const GET: APIRoute = ({ site }) => {
	const urls = paths
		.map((p) => `\t<url><loc>${new URL(p, site).href}</loc></url>`)
		.join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
