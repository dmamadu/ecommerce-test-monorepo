import Link from 'next/link';
import { Button } from '@ecommerce-bni/ui';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Boutique introuvable
        </h2>
        <p className="text-gray-600 mb-8">
          La boutique que vous recherchez n'existe pas ou a été désactivée.
        </p>
        <Link href="/">
          <Button variant="primary" size="lg">
            Retour au marketplace
          </Button>
        </Link>
      </div>
    </div>
  );
}
