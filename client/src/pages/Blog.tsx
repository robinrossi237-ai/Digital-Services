import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useArticles } from "@/hooks/use-content";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function Blog() {
  const { data: articles, isLoading } = useArticles();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-6 text-foreground">Le Blog</h1>
            <p className="text-xl text-muted-foreground">
              Actualités, tendances technologiques et insights de notre équipe.
            </p>
          </div>

          {isLoading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {[1, 2].map(i => <div key={i} className="h-64 bg-white animate-pulse rounded-2xl"/>)}
             </div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {/* Since we don't have articles yet, show placeholder */}
               {(!articles || articles.length === 0) && (
                 <div className="col-span-full text-center py-12">
                   <p className="text-muted-foreground">Bientôt disponible...</p>
                 </div>
               )}
               
               {articles?.map(article => (
                 <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow border-none shadow-sm">
                   <div className="aspect-video bg-slate-200">
                     {/* Image placeholder */}
                   </div>
                   <CardContent className="p-6">
                     <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                       <Calendar className="h-4 w-4" />
                       {new Date(article.createdAt!).toLocaleDateString()}
                     </div>
                     <h3 className="font-bold text-xl mb-2">{article.title}</h3>
                     <p className="text-muted-foreground text-sm line-clamp-3">
                       {article.excerpt}
                     </p>
                   </CardContent>
                 </Card>
               ))}
             </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
