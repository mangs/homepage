import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(({ url, redirect }, next) => {
  if (url.hostname === 'ericgoldstein.org') {
    return redirect(`https://www.ericgoldstein.org${url.pathname}${url.search}`, 308);
  }
  return next();
});
