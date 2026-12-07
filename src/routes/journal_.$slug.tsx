import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout, Eyebrow } from "@/components/SiteLayout";
import { getArticle, ARTICLES } from "@/lib/articles";
import j1 from "@/assets/journal1.jpg";
import j2 from "@/assets/journal2.jpg";
import j3 from "@/assets/journal3.jpg";

const IMAGES: Record<string, string> = {
  "skincare-minimalista": j2,
  "bioestimuladores-de-colageno": j3,
  "avaliacao-personalizada": j1,
};

export const Route = createFileRoute("/journal_/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    const title = a ? `${a.title} · Journal Amanda Bombini` : "Journal · Amanda Bombini";
    const desc = a?.excerpt ?? "Journal Amanda Bombini.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-6 pt-48 text-center">
        <h1 className="font-serif text-4xl">Artigo não encontrado.</h1>
        <Link to="/journal" className="btn-olive mt-10">Voltar ao Journal</Link>
      </div>
    </SiteLayout>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { article: a } = Route.useLoaderData();
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  return (
    <SiteLayout>
      <article>
        <header className="mx-auto max-w-3xl px-6 pt-36 text-center lg:pt-44">
          <Eyebrow>Journal · {a.date}</Eyebrow>
          <h1 className="mt-8 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl text-balance">{a.title}</h1>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">{a.excerpt}</p>
        </header>
        <div className="mx-auto mt-16 max-w-[1200px] px-6 lg:px-12">
          <img src={IMAGES[a.slug]} alt={a.title} className="aspect-[16/9] w-full object-cover" />
        </div>
        <div className="mx-auto mt-20 max-w-[680px] px-6">
          <p className="font-serif text-2xl leading-[1.5] text-graphite">{a.intro}</p>
          {a.sections.map((s) => (
            <section key={s.heading} className="mt-14">
              <h2 className="font-serif text-3xl leading-tight">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-6 text-base leading-[1.9] text-muted-foreground">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </article>

      <section className="mt-28 bg-olive py-28 text-[#f5f2ea]">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <Eyebrow className="!text-[#d6d0bd]">Próximo passo</Eyebrow>
          <h2 className="mt-6 font-serif text-4xl leading-[1.05] lg:text-5xl text-balance">{a.cta.title}</h2>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed opacity-85">{a.cta.text}</p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <Link to="/contato" className="border border-[#f5f2ea] px-8 py-4 text-[10px] tracking-[0.42em] uppercase transition-colors hover:bg-[#f5f2ea] hover:text-graphite">
              Agendar Avaliação
            </Link>
            <a href="https://wa.me/5519995683512" target="_blank" rel="noreferrer" className="link-underline text-[10px] tracking-[0.42em] uppercase">
              Conversar pelo WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-24 lg:px-12">
        <Eyebrow>Continue lendo</Eyebrow>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} to="/journal/$slug" params={{ slug: o.slug }} className="group block border-t border-graphite/20 pt-6">
              <span className="text-[10px] tracking-[0.42em] uppercase text-muted-foreground">{o.date}</span>
              <h3 className="mt-3 font-serif text-2xl group-hover:text-olive transition-colors">{o.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
