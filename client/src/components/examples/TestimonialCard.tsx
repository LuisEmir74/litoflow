import TestimonialCard from '../TestimonialCard';

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        name="María González"
        company="Distribuidora El Sol"
        testimonial="Excelente servicio y calidad. Nuestros catálogos quedaron perfectos y la entrega fue muy rápida."
        rating={5}
      />
    </div>
  );
}
