export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.houseformstudios.com") {
    return Response.redirect(
      "https://houseformstudios.com" + url.pathname + url.search,
      301
    );
  }
  return context.next();
}
