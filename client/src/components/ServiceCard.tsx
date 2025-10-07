import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'wouter';
import { FileText } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
  categoryColor: 'primary' | 'secondary' | 'accent';
}

export default function ServiceCard({ title, description, image, category, categoryColor }: ServiceCardProps) {
  const categoryBgMap = {
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-chart-2 text-white',
    accent: 'bg-success text-white',
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-transform duration-300 hover:-translate-y-1" data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardHeader className="gap-2">
        <Badge className={`${categoryBgMap[categoryColor]} w-fit`} data-testid={`badge-category-${category.toLowerCase()}`}>
          {category}
        </Badge>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      <CardFooter>
        <Link href="/cotizaciones">
          <Button className="w-full gap-2" data-testid={`button-quote-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            <FileText className="w-4 h-4" />
            Cotizar Servicio
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
