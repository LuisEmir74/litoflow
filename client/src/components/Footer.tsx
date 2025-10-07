import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SiFacebook, SiInstagram, SiTiktok } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">LI</span>
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">Lito Impresores</div>
                <div className="text-xs text-muted-foreground leading-tight">JM</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Soluciones publicitarias con tecnología de última generación e inteligencia artificial.
            </p>
            <div className="flex gap-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-facebook">
                <Button size="icon" variant="ghost">
                  <SiFacebook className="w-5 h-5" />
                </Button>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-instagram">
                <Button size="icon" variant="ghost">
                  <SiInstagram className="w-5 h-5" />
                </Button>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" data-testid="link-footer-tiktok">
                <Button size="icon" variant="ghost">
                  <SiTiktok className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/servicios">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground" data-testid="link-footer-services">
                    Litografía
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/servicios">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Diseño Gráfico
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/servicios">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Papelería Comercial
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/servicios">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Artículos Publicitarios
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/nosotros">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground" data-testid="link-footer-about">
                    Nosotros
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/portafolio">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Portafolio
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/cotizaciones">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Cotizaciones
                  </Button>
                </Link>
              </li>
              <li>
                <Link href="/contacto">
                  <Button variant="ghost" className="h-auto p-0 hover:no-underline justify-start text-muted-foreground hover:text-foreground">
                    Contacto
                  </Button>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="tel:3173314113" className="hover:text-foreground" data-testid="text-footer-phone">
                  317 331 4113
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="mailto:kidmarcos2009@hotmail.com" className="hover:text-foreground">
                  kidmarcos2009@hotmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Lito Impresores JM. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted-foreground">
            Fundador: MARCO ANTONIO AGUILAR PARRA
          </p>
        </div>
      </div>
    </footer>
  );
}
