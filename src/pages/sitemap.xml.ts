import type { APIRoute } from "astro";

type Entry = { path: string; priority: number };

export const GET: APIRoute = ({ site }) => {
	const entries: Entry[] = [
		{ path: "/", priority: 1.0 },
		{ path: "/gallery/", priority: 0.6 },
	];

	const urls = entries
		.map(({ path, priority }) =>
			[
				"  <url>",
				`    <loc>${new URL(path, site).href}</loc>`,
				`    <priority>${priority.toFixed(1)}</priority>`,
				"  </url>",
			]
				.join("\n"),
		)
		.join("\n");

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
