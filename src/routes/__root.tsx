import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { site } from "@/lib/site";
import appCss from "../styles.css?url";

const APP_NAME = site.name;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: site.description },
      { name: "theme-color", content: "#ff7a12" },
      { name: "application-name", content: APP_NAME },
      { name: "twitter:site", content: site.xHandle },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=11" },
      { rel: "icon", href: "/favicon.ico?v=11", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon.png?v=11" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=11" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
    ],
  }),
  component: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument() {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-6 text-center text-fg">
      <p className="text-sm tracking-brand text-muted">404</p>
      <h1 className="text-2xl font-medium">Page not found</h1>
      <a href="/" className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
        Back to Arkeos
      </a>
    </main>
  );
}
