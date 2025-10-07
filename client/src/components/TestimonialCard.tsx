import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  company: string;
  testimonial: string;
  rating: number;
}

export default function TestimonialCard({ name, company, testimonial, rating }: TestimonialCardProps) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="h-full" data-testid={`card-testimonial-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="pt-6 space-y-4">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < rating ? 'fill-chart-4 text-chart-4' : 'text-muted'
              }`}
            />
          ))}
        </div>
        <p className="text-foreground italic">"{testimonial}"</p>
        <div className="flex items-center gap-3 pt-2">
          <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold" data-testid={`text-testimonial-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</div>
            <div className="text-sm text-muted-foreground">{company}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
