import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleClick = () => {
    window.open('https://wa.me/573173314113', '_blank');
  };

  return (
    <Button
      size="icon"
      onClick={handleClick}
      className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-success hover:bg-success shadow-lg z-50 animate-pulse"
      data-testid="button-whatsapp-float"
    >
      <MessageCircle className="w-6 h-6 text-white" />
    </Button>
  );
}
