import { useState } from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import type { BlogPost } from '@shared/schema';

const categories = [
  { value: '', label: 'Todos' },
  { value: 'diseno_grafico', label: 'Diseño Gráfico' },
  { value: 'ia_automatizacion', label: 'IA y Automatización' },
  { value: 'tendencias', label: 'Tendencias' },
  { value: 'consejos', label: 'Consejos' },
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('');

  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog', selectedCategory],
    queryFn: async () => {
      const url = selectedCategory 
        ? `/api/blog?category=${selectedCategory}` 
        : '/api/blog';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch posts');
      return response.json();
    },
  });

  const formatDate = (dateString: Date) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getCategoryLabel = (category: string) => {
    const cat = categories.find(c => c.value === category);
    return cat?.label || category;
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">
              Blog
            </h1>
            <p className="text-xl text-muted-foreground">
              Noticias, tendencias y consejos sobre diseño gráfico, herramientas de IA y el futuro de la impresión
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.value)}
                data-testid={`button-category-${category.value || 'all'}`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <Skeleton className="h-48 w-full rounded-t-md" />
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} data-testid={`link-blog-${post.slug}`}>
                  <Card className="h-full hover-elevate cursor-pointer transition-all">
                    {post.featuredImageUrl && (
                      <div className="h-48 w-full overflow-hidden rounded-t-md">
                        <img
                          src={post.featuredImageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" data-testid={`badge-category-${post.slug}`}>
                          {getCategoryLabel(post.category)}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(post.publishedAt)}</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl" data-testid={`text-title-${post.slug}`}>
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4" data-testid={`text-excerpt-${post.slug}`}>
                        {post.excerpt}
                      </p>
                      <Button variant="ghost" className="gap-2 p-0 h-auto">
                        Leer más <ArrowRight className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">
                No hay posts disponibles en esta categoría
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
