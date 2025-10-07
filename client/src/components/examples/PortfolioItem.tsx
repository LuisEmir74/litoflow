import PortfolioItem from '../PortfolioItem';
import portfolioImage from '@assets/generated_images/Portfolio_example_work_251e32e5.png';

export default function PortfolioItemExample() {
  return (
    <div className="p-8 max-w-md">
      <PortfolioItem
        image={portfolioImage}
        title="Campaña Corporativa"
        description="Diseño completo de identidad corporativa incluyendo papelería y material publicitario."
      />
    </div>
  );
}
