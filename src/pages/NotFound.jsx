import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Button from '../components/common/Button';

export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="min-h-[82vh] bg-forest-dark text-sand-bg flex items-center justify-center px-5 pt-28 pb-20 text-center">
      <div className="max-w-xl space-y-6">
        <p className="font-serif text-7xl sm:text-8xl text-coral-light leading-none">
          404
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="text-sm sm:text-base text-sand/75 leading-relaxed">
          The route you tried to visit doesn’t exist or may have moved. Head
          back to the CUET Career Club homepage to continue exploring.
        </p>
        <div className="pt-2">
          <Button to="/" variant="coral" size="lg" icon={ArrowLeft} iconPosition="left">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  );
}
