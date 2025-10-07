import { useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';
import type { BlogPost as BlogPostType } from '@shared/schema';

const categories = [
  { value: 'diseno_grafico', label: 'Diseño Gráfico' },
  { value: 'ia_automatizacion', label: 'IA y Automatización' },
  { value: 'tendencias', label: 'Tendencias' },
  { value: 'consejos', label: 'Consejos' },
];

export default function BlogPost() {
  const { slug } = useParams();

  const { data: post, isLoading } = useQuery<BlogPostType>({
    queryKey: ['/api/blog', slug],
    queryFn: async () => {
      const response = await fetch(`/api/blog/${slug}`);
      if (!response.ok) throw new Error('Failed to fetch post');
      return response.json();
    },
  });

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | Lito Impresores JM - Blog`;
      
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', post.excerpt);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'description';
        meta.content = post.excerpt;
        document.head.appendChild(meta);
      }
    }
  }, [post]);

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

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <section className="py-8">
          <div className="container mx-auto px-6">
            <Skeleton className="h-8 w-32 mb-8" />
            <Skeleton className="h-96 w-full rounded-md mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post no encontrado</h1>
          <Link href="/blog">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="py-8">
        <div className="container mx-auto px-6">
          <Link href="/blog" data-testid="link-back-blog">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Volver al blog
            </Button>
          </Link>

          <article className="max-w-4xl mx-auto">
            {post.featuredImageUrl && (
              <div className="h-96 w-full overflow-hidden rounded-md mb-8">
                <img
                  src={post.featuredImageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  data-testid="img-featured"
                />
              </div>
            )}

            <div className="flex items-center gap-3 mb-6">
              <Badge variant="secondary" data-testid="badge-category">
                {getCategoryLabel(post.category)}
              </Badge>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span data-testid="text-date">{formatDate(post.publishedAt)}</span>
              </div>
            </div>

            <h1 className="text-5xl font-bold mb-6" data-testid="text-title">
              {post.title}
            </h1>

            <p className="text-xl text-muted-foreground mb-8" data-testid="text-excerpt">
              {post.excerpt}
            </p>

            <Card>
              <CardContent className="pt-6">
                <div 
                  className="prose prose-lg max-w-none dark:prose-invert"
                  data-testid="content-markdown"
                >
                  <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                    {post.contentMarkdown}
                  </ReactMarkdown>
                </div>
              </CardContent>
            </Card>

            <div className="mt-12 pt-8 border-t">
              <Link href="/blog">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Ver más artículos
                </Button>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
