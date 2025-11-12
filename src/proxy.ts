// import { NextRequest, NextResponse } from 'next/server';
// import createMiddleware from 'next-intl/middleware';
// import { routing } from './i18n/routing';

// const intlMiddleware = createMiddleware(routing);

// export default function middleware(request: NextRequest) {

//   const response = intlMiddleware(request);
//   if (response) return response;

//   const { pathname } = request.nextUrl;

//   if (pathname === '/') {
//     const defaultLocale = routing.defaultLocale;
//     return NextResponse.redirect(new URL(`/${defaultLocale}`, request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
// };


import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = routing.locales.some(
    (locale) => pathname.startsWith(`/${locale}`)
  );

  if (!hasLocalePrefix) {
    const defaultLocale = routing.defaultLocale;
    return NextResponse.redirect(new URL(`/${defaultLocale}${pathname}`, request.url));
  }

  return intlMiddleware(request) || NextResponse.next();
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
};

