import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const isHtml = response.headers.get("content-type")?.startsWith("text/html");

  if (
    response.status === 200 &&
    isHtml &&
    !context.url.pathname.startsWith("/_server-islands")
  ) {
    response.headers.set("Cache-Control", "public, max-age=60");
  }

  return response;
});
