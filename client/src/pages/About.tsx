import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Award, Users } from 'lucide-react';
import founderImage from '@assets/foto marco antonio aguilar _1759239437185.jpg';
import teamImage from '@assets/stock_images/professional_printin_4a8e85c0.jpg';

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Calidad',
      description: 'Compromiso con la excelencia en cada proyecto que realizamos',
    },
    {
      icon: Users,
      title: 'Servicio al Cliente',
      description: 'Atención personalizada y asesoría en todo momento',
    },
    {
      icon: Target,
      title: 'Innovación',
      description: 'Tecnología de punta e inteligencia artificial',
    },
    {
      icon: Eye,
      title: 'Creatividad',
      description: 'Soluciones únicas adaptadas a cada necesidad',
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4" data-testid="text-about-title">Sobre Nosotros</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Somos una empresa colombiana especializada en litografía y diseño gráfico,
            comprometida con la calidad y la innovación
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <img
              src={teamImage}
              alt="Equipo Lito Impresores JM"
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
              data-testid="img-team"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6" data-testid="text-history-title">Nuestra Historia</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Lito Impresores JM nace de la pasión por la creatividad y el compromiso con la excelencia.
              Fundada por MARCO ANTONIO AGUILAR PARRA, nuestra empresa se ha consolidado como un referente
              en el sector de la litografía y el diseño gráfico en Colombia.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Con tecnología de última generación e inteligencia artificial, ofrecemos soluciones integrales
              que van desde el diseño hasta la producción final, garantizando resultados que superan las
              expectativas de nuestros clientes.
            </p>
            <p className="text-lg text-muted-foreground">
              Nuestro eslogan "Tenemos la solución a tus necesidades publicitarias" refleja nuestro
              compromiso de ser el aliado estratégico que tu empresa necesita para destacar en el mercado.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <Target className="w-12 h-12 mb-4" />
              <CardTitle className="text-2xl" data-testid="text-mission-title">Nuestra Misión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-primary-foreground/90">
                Proveer soluciones publicitarias de alta calidad mediante tecnología de última generación
                e inteligencia artificial, superando las expectativas de nuestros clientes y contribuyendo
                al crecimiento de sus negocios.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-chart-2 text-white">
            <CardHeader>
              <Eye className="w-12 h-12 mb-4" />
              <CardTitle className="text-2xl" data-testid="text-vision-title">Nuestra Visión</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-white/90">
                Ser reconocidos como la empresa líder en Colombia en soluciones de litografía y diseño
                gráfico, destacando por nuestra innovación tecnológica, creatividad y compromiso con
                la satisfacción del cliente.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-values-title">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center hover-elevate">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="bg-card rounded-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold mb-6" data-testid="text-founder-title">Nuestro Fundador</h2>
              <h3 className="text-2xl font-semibold text-primary mb-4">MARCO ANTONIO AGUILAR PARRA</h3>
              <p className="text-lg text-muted-foreground mb-4">
                Con una visión emprendedora y pasión por la excelencia, Marco Antonio fundó Lito Impresores JM
                con el objetivo de transformar la industria de la litografía en Colombia mediante la integración
                de tecnología avanzada y creatividad.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Su liderazgo y compromiso con la calidad han sido fundamentales para establecer a la empresa
                como un referente en el sector, siempre buscando soluciones innovadoras que impulsen el éxito
                de nuestros clientes.
              </p>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="font-semibold">Contacto directo:</span>
                <a href="tel:3173314113" className="text-primary hover:underline" data-testid="text-founder-phone">
                  317 331 4113
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={founderImage}
                alt="MARCO ANTONIO AGUILAR PARRA"
                className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                data-testid="img-founder"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
