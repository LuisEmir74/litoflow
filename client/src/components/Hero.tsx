import { Button } from '@/components/ui/button';
import { MessageCircle, FileText } from 'lucide-react';
import { Link } from 'wouter';
import heroImage from '@assets/generated_images/Printing_shop_hero_image_66bee072.png';

export default function Hero() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/573173314113', '_blank');
  };

  return (
    <section className="relative w-full h-[600px] lg:h-[700px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30" />
      
      <div className="relative container mx-auto px-6 h-full flex items-center">
        <div className="max-w-3xl text-white">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight" data-testid="text-hero-title">
            Tenemos la solución a tus necesidades publicitarias
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-white/90">
            Litografía, diseño gráfico y artículos publicitarios con tecnología de última generación
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="gap-2 bg-success hover:bg-success text-white border border-success"
              data-testid="button-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp
            </Button>
            <Link href="/cotizaciones">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-background/20 backdrop-blur-sm text-white border-white/40 hover:bg-background/30"
                data-testid="button-quote"
              >
                <FileText className="w-5 h-5" />
                Solicitar Cotización
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
