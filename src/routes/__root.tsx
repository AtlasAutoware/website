import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import archivo from "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url";
import { Footer } from "@/components/Footer";
import { LIGHTS_SCRIPT } from "@/components/home/Hero";
import { Nav } from "@/components/Nav";
import { SITE_URL } from "@/lib/meta";
import appCss from "../styles.css?url";

/** A full red screen for the 404 and for a page that failed to load. */
function Status({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="aa-red status">
        <div className="aa-wrap">
          <h1 className="aa-display">{title}</h1>
          <p className="aa-lead aa-top__lead">{text}</p>
          <div className="aa-actions">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function NotFoundComponent() {
  return (
    <Status title="Wrong turn." text="There is nothing at this address.">
      <Link to="/" className="aa-btn">
        Go to the home page
      </Link>
    </Status>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <Status title="It stalled." text="This page did not load. Reloading usually fixes it.">
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="aa-btn"
      >
        Reload
      </button>
      <Link to="/" className="aa-link aa-link--strong">
        Go to the home page
      </Link>
    </Status>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // Site-wide tags only; each route adds its own title, description, og:url and canonical
  // through pageHead() in lib/meta.ts. The title here is the fallback for the 404 page.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#dc2626" },
      { title: "Atlas Autoware" },
      { property: "og:site_name", content: "Atlas Autoware" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Render of the car in front of the figures 1/10 cut from plywood, with the words Atlas Autoware",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og.jpg` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "preload", as: "font", type: "font/woff2", href: archivo, crossOrigin: "anonymous" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Decides before the first paint whether the home page starts with the lights off. */}
        <script dangerouslySetInnerHTML={{ __html: LIGHTS_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
