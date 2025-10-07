import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone } from 'lucide-react';
import { SiFacebook, SiInstagram, SiTiktok } from 'react-icons/si';
import logoImage from '@assets/logo_1759252106433.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/servicios', label: 'Servicios' },
    { path: '/portafolio', label: 'Portafolio' },
    { path: '/nosotros', label: 'Nosotros' },
    { path: '/blog', label: 'Blog' },
    { path: '/cotizaciones', label: 'Cotizaciones' },
    { path: '/contacto', label: 'Contacto' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-sm' : 'bg-background'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex h-24 items-center justify-between">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center hover-elevate px-4 py-2 rounded-md -ml-4 cursor-pointer">
              <img 
                src={logoImage} 
                alt="Lito Impresores JM" 
                className="h-20 w-auto"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-nav-${item.label.toLowerCase()}`}>
                <Button
                  variant={location === item.path ? 'secondary' : 'ghost'}
                  className="font-medium"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 mr-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-facebook"
              >
                <Button size="icon" variant="ghost">
                  <SiFacebook className="w-4 h-4" />
                </Button>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
              >
                <Button size="icon" variant="ghost">
                  <SiInstagram className="w-4 h-4" />
                </Button>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-tiktok"
              >
                <Button size="icon" variant="ghost">
                  <SiTiktok className="w-4 h-4" />
                </Button>
              </a>
            </div>

            <a href="tel:3173314113" data-testid="link-phone">
              <Button className="hidden sm:flex gap-2">
                <Phone className="w-4 h-4" />
                <span>317 331 4113</span>
              </Button>
            </a>

            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu-toggle"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden border-t py-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-mobile-${item.label.toLowerCase()}`}>
                <Button
                  variant={location === item.path ? 'secondary' : 'ghost'}
                  className="w-full justify-start font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            <div className="flex flex-row items-center gap-2 pt-4 border-t">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Button size="icon" variant="ghost">
                  <SiFacebook className="w-4 h-4" />
                </Button>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Button size="icon" variant="ghost">
                  <SiInstagram className="w-4 h-4" />
                </Button>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                <Button size="icon" variant="ghost">
                  <SiTiktok className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
