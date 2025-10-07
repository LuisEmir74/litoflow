import PortfolioItem from '@/components/PortfolioItem';
import TestimonialCard from '@/components/TestimonialCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import portfolioImage from '@assets/generated_images/Portfolio_example_work_251e32e5.png';
import lithoImage from '@assets/generated_images/Lithography_service_image_c0a469ec.png';
import designImage from '@assets/generated_images/Graphic_design_service_image_d4093db4.png';
import stationeryImage from '@assets/generated_images/Stationery_products_image_84f84da7.png';
import promoImage from '@assets/generated_images/Promotional_items_image_a9132233.png';

import mugsImage from '@assets/stock_images/promotional_branded__ff095c55.jpg';
import tshirtsImage from '@assets/stock_images/custom_printed_t-shi_238122e5.jpg';
import braceletsImage from '@assets/stock_images/promotional_silicone_fcb02d01.jpg';
import buttonsImage from '@assets/stock_images/promotional_pin_butt_b25fb016.jpg';
import pensImage from '@assets/stock_images/branded_promotional__204b98e4.jpg';
import plannersImage from '@assets/stock_images/custom_branded_plann_c4904ef3.jpg';
import bannersImage from '@assets/stock_images/large_advertising_ba_f74f1850.jpg';
import cardsImage from '@assets/stock_images/business_cards_profe_a94e6ef1.jpg';
import announcementsImage from '@assets/stock_images/event_announcements__6d285879.jpg';

export default function Portfolio() {
  const products = [
    {
      image: mugsImage,
      title: 'Tazas Personalizadas',
      description: 'Tazas de cerámica con impresión personalizada de alta calidad para promocionar tu marca.',
    },
    {
      image: tshirtsImage,
      title: 'Camisetas Corporativas',
      description: 'Camisetas personalizadas con tu diseño, ideales para eventos y uniformes empresariales.',
    },
    {
      image: braceletsImage,
      title: 'Pulseras Promocionales',
      description: 'Pulseras de silicona personalizadas, perfectas para eventos y campañas de branding.',
    },
    {
      image: buttonsImage,
      title: 'Botones y Pins',
      description: 'Botones personalizados con impresión de alta calidad para eventos y promociones.',
    },
    {
      image: pensImage,
      title: 'Bolígrafos Personalizados',
      description: 'Bolígrafos corporativos con tu logo, el regalo promocional clásico y efectivo.',
    },
    {
      image: plannersImage,
      title: 'Agendas Corporativas',
      description: 'Agendas y planners personalizados para regalos ejecutivos y material corporativo.',
    },
    {
      image: bannersImage,
      title: 'Banners Publicitarios',
      description: 'Banners de gran formato para publicidad exterior y eventos, impresión de alta calidad.',
    },
    {
      image: cardsImage,
      title: 'Tarjetas de Presentación',
      description: 'Tarjetas profesionales con acabados premium que causan excelente primera impresión.',
    },
    {
      image: announcementsImage,
      title: 'Invitaciones y Anuncios',
      description: 'Invitaciones y anuncios personalizados para eventos especiales y corporativos.',
    },
  ];

  const allProjects = [
    {
      image: portfolioImage,
      title: 'Campaña Corporativa Completa',
      description: 'Diseño de identidad corporativa, papelería y material publicitario para empresa del sector retail.',
    },
    {
      image: lithoImage,
      title: 'Catálogo de Productos',
      description: 'Impresión offset de 10,000 catálogos con acabado brillante y encuadernación profesional.',
    },
    {
      image: designImage,
      title: 'Branding Restaurante',
      description: 'Desarrollo de marca completa: logotipo, menús, señalización y packaging personalizado.',
    },
    {
      image: stationeryImage,
      title: 'Papelería Corporativa Premium',
      description: 'Set completo de papelería con papel especial y acabados en relieve para despacho de abogados.',
    },
    {
      image: promoImage,
      title: 'Artículos Promocionales',
      description: 'Kit de productos personalizados para evento corporativo: agendas, bolígrafos y USB.',
    },
    {
      image: portfolioImage,
      title: 'Material Publicitario',
      description: 'Campaña completa con volantes, afiches y lonas para lanzamiento de producto.',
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
    {
      name: 'Ana Martínez',
      company: 'Boutique Elegancia',
      testimonial: 'La papelería corporativa refleja perfectamente la elegancia de nuestra marca. Excelente trabajo.',
      rating: 5,
    },
    {
      name: 'Jorge Silva',
      company: 'Tech Solutions SAS',
      testimonial: 'Los artículos promocionales fueron un éxito en nuestro evento. Gran calidad y puntualidad.',
      rating: 5,
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4" data-testid="text-portfolio-title">Nuestro Portafolio</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubre algunos de nuestros trabajos más destacados y conoce la opinión de clientes satisfechos
          </p>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-4" data-testid="text-products-title">
            Catálogo de Productos
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Descubre nuestra amplia gama de productos personalizables para promocionar tu marca
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <PortfolioItem key={product.title} {...product} />
            ))}
          </div>
        </div>

        <Tabs defaultValue="all" className="mb-20">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 md:grid-cols-4 mb-12">
            <TabsTrigger value="all" data-testid="tab-all">Todos</TabsTrigger>
            <TabsTrigger value="design" data-testid="tab-design">Diseño</TabsTrigger>
            <TabsTrigger value="print" data-testid="tab-print">Impresión</TabsTrigger>
            <TabsTrigger value="promo" data-testid="tab-promo">Promocionales</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProjects.map((project) => (
                <PortfolioItem key={project.title} {...project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="design" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProjects.slice(0, 3).map((project) => (
                <PortfolioItem key={project.title} {...project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="print" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProjects.slice(1, 4).map((project) => (
                <PortfolioItem key={project.title} {...project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="promo" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProjects.slice(4).map((project) => (
                <PortfolioItem key={project.title} {...project} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div>
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-testimonials-section-title">
            Testimonios de Clientes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
