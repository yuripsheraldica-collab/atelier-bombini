import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type ErrorComponentProps,
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl text-foreground">404</h1>
        <p className="mt-4 text-sm tracking-[0.32em] uppercase text-muted-foreground">
          Página não encontrada
        </p>
        <Link to="/" className="btn-olive mt-8">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl">Algo não carregou</h1>
        <p className="mt-3 text-sm text-muted-foreground">Tente novamente em instantes.</p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-olive mt-8"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Amanda Bombini — Clínica de Estética Avançada" },
      {
        name: "description",
        content:
          "Maison de medicina estética em São Paulo. Protocolos personalizados, beleza natural e atendimento concierge privado.",
      },
      { name: "author", content: "Amanda Bombini" },
      { property: "og:title", content: "Amanda Bombini — Clínica de Estética Avançada" },
      {
        property: "og:description",
        content:
          "Estética de alto luxo para homens e mulheres. Experiência privada, discreta e cinematográfica.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Amanda Bombini — Clínica de Estética Avançada" },
      { name: "description", content: "Amanda Bombini Studio offers an ultra-premium website for an advanced aesthetic clinic, inspired by international luxury boutiques." },
      { property: "og:description", content: "Amanda Bombini Studio offers an ultra-premium website for an advanced aesthetic clinic, inspired by international luxury boutiques." },
      { name: "twitter:description", content: "Amanda Bombini Studio offers an ultra-premium website for an advanced aesthetic clinic, inspired by international luxury boutiques." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/96b85473-ff99-4c97-a68d-a26bc7c9f4a6/id-preview-8092cfbe--2c3c56bd-ead3-4cbf-8d2b-4683f163d424.lovable.app-1779897923250.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/96b85473-ff99-4c97-a68d-a26bc7c9f4a6/id-preview-8092cfbe--2c3c56bd-ead3-4cbf-8d2b-4683f163d424.lovable.app-1779897923250.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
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
      <Outlet />
    </QueryClientProvider>
  );
}
