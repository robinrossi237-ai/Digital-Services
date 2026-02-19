import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useArticles } from "@/hooks/use-content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Eye, Search, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Link } from "wouter";

export default function Blog() {
  const { data: articles, isLoading } = useArticles();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles?.filter(article => 
    article.published && 
    (article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
     article.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-32 pb-20">
        <header className="max-w-3xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6"
          >
            Blog & Actualités Tech
          </motion.h1>
          <p className="text-muted-foreground text-lg mb-8">
            Découvrez nos derniers articles, tutoriels et retours d'expérience sur les technologies modernes.
          </p>

          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher un article ou un tag..." 
              className="pl-10 rounded-full bg-white shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(!filteredArticles || filteredArticles.length === 0) && (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">Aucun article trouvé.</p>
              </div>
            )}
            
            {filteredArticles?.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${article.slug}`}>
                  <Card className="h-full group cursor-pointer overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="aspect-video overflow-hidden bg-slate-200 relative">
                      {article.coverImageUrl ? (
                        <img 
                          src={article.coverImageUrl} 
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 font-display font-bold text-2xl">
                          Digital Services
                        </div>
                      )}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {article.tags?.slice(0, 2).map(tag => (
                          <Badge key={tag} className="bg-white/90 text-primary hover:bg-white border-none">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <CardHeader className="p-6 pb-2">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('fr-FR') : 'Date inconnue'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {article.readingTime || 5} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {article.viewCount || 0}
                        </span>
                      </div>
                      <CardTitle className="font-display font-bold text-xl group-hover:text-primary transition-colors">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center text-primary font-medium text-sm">
                        Lire la suite <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
