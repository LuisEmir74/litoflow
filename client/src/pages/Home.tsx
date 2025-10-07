import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import PortfolioItem from '@/components/PortfolioItem';
import TestimonialCard from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import lithoImage from '@assets/generated_images/Lithography_service_image_c0a469ec.png';
import designImage from '@assets/generated_images/Graphic_design_service_image_d4093db4.png';
import stationeryImage from '@assets/generated_images/Stationery_products_image_84f84da7.png';
import promoImage from '@assets/generated_images/Promotional_items_image_a9132233.png';
import portfolioImage from '@assets/generated_images/Portfolio_example_work_251e32e5.png';

export default function Home() {
  const services = [
    {
      title: 'Litografía Profesional',
      description: 'Impresión offset de alta calidad para grandes volúmenes con los mejores acabados.',
      image: lithoImage,
      category: 'Impresión',
      categoryColor: 'primary' as const,
    },
    {
      title: 'Diseño Gráfico',
      description: 'Creación de diseños únicos y profesionales que transmiten la identidad de tu marca.',
      image: designImage,
      category: 'Diseño',
      categoryColor: 'secondary' as const,
    },
    {
      title: 'Papelería Comercial',
      description: 'Tarjetas de presentación, membretes, sobres y todo lo necesario para tu empresa.',
      image: stationeryImage,
      category: 'Productos',
      categoryColor: 'accent' as const,
    },
    {
      title: 'Artículos Publicitarios',
      description: 'Productos promocionales personalizados para potenciar tu marca y fidelizar clientes.',
      image: promoImage,
      category: 'Publicidad',
      categoryColor: 'primary' as const,
    },
  ];

  const testimonials = [
    {
      name: 'María González',
      company: 'Distribuidora El Sol',
      testimonial: 'Excelente servicio y calidad. Nuestros catálogos quedaron perfectos y la entrega fue muy rápida.',
      rating: 5,
    },
    {
      name: 'Carlos Ramírez',
      company: 'Restaurante La Cosecha',
      testimonial: 'El diseño de nuestros menús superó nuestras expectativas. Muy profesionales y creativos.',
      rating: 5,
    },
  ];

  const features = [
    'Tecnología de última generación',
    'Inteligencia artificial aplicada',
    'Entregas rápidas y confiables',
    'Asesoría personalizada',
  ];

  return (
    <div>
      <Hero />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" data-testid="text-services-title">Nuestros Servicios</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluciones integrales en impresión y diseño para impulsar tu negocio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/servicios">
              <Button size="lg" className="gap-2" data-testid="button-view-all-services">
                Ver Todos los Servicios
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6" data-testid="text-why-us-title">¿Por qué elegirnos?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                En Lito Impresores JM combinamos experiencia, tecnología y creatividad para ofrecerte
                las mejores soluciones publicitarias en Colombia.
              </p>
              <div className="space-y-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    </div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
              <Link href="/nosotros">
                <Button size="lg" variant="outline" className="mt-8 gap-2" data-testid="button-learn-more">
                  Conoce Más Sobre Nosotros
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <PortfolioItem
                image={portfolioImage}
                title="Campaña Corporativa"
                description="Identidad completa"
              />
              <PortfolioItem
                image={lithoImage}
                title="Material Impreso"
                description="Alta calidad"
              />
              <PortfolioItem
                image={designImage}
                title="Diseño Creativo"
                description="Soluciones visuales"
              />
              <PortfolioItem
                image={stationeryImage}
                title="Papelería Premium"
                description="Presentación profesional"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4" data-testid="text-testimonials-title">Lo que dicen nuestros clientes</h2>
            <p className="text-xl text-muted-foreground">
              Testimonios reales de empresas satisfechas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4" data-testid="text-cta-title">¿Listo para dar vida a tus ideas?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Solicita una cotización gratuita y descubre cómo podemos ayudarte
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/cotizaciones">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2"
                data-testid="button-cta-quote"
              >
                Solicitar Cotización
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/contacto">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground border-primary-foreground/40 hover:bg-primary-foreground/20"
                data-testid="button-cta-contact"
              >
                Contactar Ahora
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
