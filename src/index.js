\
/**
 * Cloudflare Worker entry point.
 * Static site files are served by the Workers Static Assets binding (ASSETS).
 * R2 bucket binding name: home
 *
 * R2 image route:
 *   /media/<object-key>
 * Example:
 *   /media/gallery/christmas-01.jpg
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/media/")) {
      const key = decodeURIComponent(url.pathname.slice("/media/".length));
      if (!key || key.includes("..")) {
        return new Response("Bad request", { status: 400 });
      }

      const object = await env.home.get(key);
      if (!object) return new Response("Image not found", { status: 404 });

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set("etag", object.httpEtag);
      headers.set("cache-control", "public, max-age=3600");
      headers.set("x-content-type-options", "nosniff");
      return new Response(object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  }
};
