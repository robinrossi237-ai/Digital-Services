import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft, Calendar, Clock, Eye } from "lucide-react";
import { type Article } from "@shared/schema";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ArticleDetailProps = {
  params?: {
    slug?: string;
  };
};

export default function ArticleDetail({ params }: ArticleDetailProps) {
  const slug = params?.slug ?? "";
  const { data: article, isLoading } = useQuery<Article>({
    queryKey: [`/api/articles/${slug}`],
    enabled: Boolean(slug),
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container px-4 md:px-6">
          <Link href="/blog">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" /> Retour au blog
            </Button>
          </Link>

          {isLoading ? (
            <div className="h-80 bg-white rounded-2xl animate-pulse" />
          ) : !article ? (
            <div className="content-box text-center p-10">
              <h1 className="text-2xl font-display font-bold mb-2">Article introuvable</h1>
              <p className="text-muted-foreground">Cet article n'existe pas ou a ete supprime.</p>
            </div>
          ) : (
            <article className="content-box p-0 overflow-hidden">
              <div className="aspect-video bg-slate-100">
                {article.coverImageUrl ? (
                  <img src={article.coverImageUrl} alt={article.title} className="w-full h-full object-cover" />
                ) : null}
              </div>

              <div className="p-8 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    {(article.tags || []).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold">{article.title}</h1>
                  {article.excerpt ? <p className="text-muted-foreground text-lg">{article.excerpt}</p> : null}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("fr-FR") : "Date inconnue"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readingTime || 5} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {article.viewCount || 0} vues
                  </span>
                </div>

                <section>
                  <h2 className="text-xl font-semibold mb-2">Contenu</h2>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{article.content}</div>
                </section>
              </div>
            </article>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
