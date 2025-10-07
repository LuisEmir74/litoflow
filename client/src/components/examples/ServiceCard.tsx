import ServiceCard from '../ServiceCard';
import lithoImage from '@assets/generated_images/Lithography_service_image_c0a469ec.png';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        title="Litografía Profesional"
        description="Impresión offset de alta calidad para grandes volúmenes con los mejores acabados."
        image={lithoImage}
        category="Impresión"
        categoryColor="primary"
      />
    </div>
  );
}
