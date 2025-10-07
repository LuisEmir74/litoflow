import ServiceCard from '@/components/ServiceCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Printer, Palette, FileText, Gift, Sparkles, Zap } from 'lucide-react';

import lithoImage from '@assets/generated_images/Lithography_service_image_c0a469ec.png';
import designImage from '@assets/generated_images/Graphic_design_service_image_d4093db4.png';
import stationeryImage from '@assets/generated_images/Stationery_products_image_84f84da7.png';
import promoImage from '@assets/generated_images/Promotional_items_image_a9132233.png';
import popImage from '@assets/stock_images/point_of_sale_displa_6bdbd1d7.jpg';

export default function Services() {
  const services = [
    {
      title: 'Litografía Profesional',
      description: 'Impresión offset de alta calidad para grandes volúmenes. Catálogos, revistas, libros y material corporativo con acabados premium.',
      image: lithoImage,
      category: 'Impresión',
      categoryColor: 'primary' as const,
    },
    {
      title: 'Diseño Gráfico',
      description: 'Creación de identidad visual, logotipos, branding completo, diseño editorial y material publicitario que comunica tu mensaje.',
      image: designImage,
      category: 'Diseño',
      categoryColor: 'secondary' as const,
    },
    {
      title: 'Papelería Comercial',
      description: 'Tarjetas de presentación, membretes, sobres, facturas, carpetas corporativas y todo lo necesario para tu oficina.',
      image: stationeryImage,
      category: 'Productos',
      categoryColor: 'accent' as const,
    },
    {
      title: 'Artículos Publicitarios',
      description: 'Productos promocionales personalizados: bolígrafos, llaveros, USB, tazas, agendas y más para potenciar tu marca.',
      image: promoImage,
      category: 'Publicidad',
      categoryColor: 'primary' as const,
    },
    {
      title: 'Impresión Digital',
      description: 'Pequeños tirajes con entregas rápidas. Volantes, afiches, banners, lonas y señalización de alto impacto visual.',
      image: lithoImage,
      category: 'Impresión',
      categoryColor: 'secondary' as const,
    },
    {
      title: 'Material POP',
      description: 'Displays, exhibidores, stands promocionales y material de punto de venta para destacar tus productos.',
      image: popImage,
      category: 'Publicidad',
      categoryColor: 'accent' as const,
    },
  ];

  const advantages = [
    {
      icon: Printer,
      title: 'Tecnología Avanzada',
      description: 'Equipos de última generación para resultados impecables',
    },
    {
      icon: Sparkles,
      title: 'Inteligencia Artificial',
      description: 'Optimización de procesos con IA para mayor eficiencia',
    },
    {
      icon: Zap,
      title: 'Entregas Rápidas',
      description: 'Cumplimiento de plazos garantizado',
    },
    {
      icon: Palette,
      title: 'Creatividad Ilimitada',
      description: 'Diseños únicos adaptados a tu marca',
    },
    {
      icon: FileText,
      title: 'Asesoría Experta',
      description: 'Te guiamos en cada paso del proceso',
    },
    {
      icon: Gift,
      title: 'Soluciones Personalizadas',
      description: 'Cada proyecto es único y especial',
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4" data-testid="text-services-page-title">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluciones completas en litografía, diseño gráfico y artículos publicitarios
            con tecnología de punta e inteligencia artificial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-advantages-title">¿Por qué somos diferentes?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <Card key={advantage.title} className="hover-elevate">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{advantage.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{advantage.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
