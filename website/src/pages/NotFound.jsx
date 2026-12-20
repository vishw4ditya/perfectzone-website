import { Link } from 'react-router-dom';
import { Droplets } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-white">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-primary-light text-primary flex items-center justify-center mx-auto mb-5">
          <Droplets className="w-8 h-8" />
        </div>
        <h1 className="text-5xl font-extrabold text-primary mb-2">404</h1>
        <h2 className="text-2xl font-bold text-dark-text mb-2">
          Page Not Found
        </h2>
        <p className="text-sm text-secondary-text mb-8">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block px-7 py-3 rounded-full water-gradient text-white text-sm font-semibold shadow-glow"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
