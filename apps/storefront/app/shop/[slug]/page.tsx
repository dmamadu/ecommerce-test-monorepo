import { notFound } from 'next/navigation';
import { Button, Card } from '@ecommerce-bni/ui';

// Types
interface Partner {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo: string;
  banner: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
  };
}

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  partnerId: string;
}

// Fonction pour récupérer les infos du partenaire
export  async function getPartner(slug: string): Promise<Partner | null> {
  // TODO: Appeler votre API
  // const res = await fetch(`https://api.ecommerce-bni.com/partners/${slug}`);
  // if (!res.ok) return null;
  // return res.json();

  // Pour l'instant, données mockées
  const partners: Record<string, Partner> = {
    'boutique-a': {
      id: '1',
      slug: 'boutique-a',
      name: 'Boutique Électronique Pro',
      description: 'Spécialiste des produits électroniques de qualité',
      logo: '/logos/boutique-a.png',
      banner: '/banners/boutique-a.jpg',
      theme: {
        primaryColor: '#2563eb',
        secondaryColor: '#1e40af',
      },
    },
    'boutique-b': {
      id: '2',
      slug: 'boutique-b',
      name: 'Mode & Style Sénégal',
      description: 'Votre destination mode au Sénégal',
      logo: '/logos/boutique-b.png',
      banner: '/banners/boutique-b.jpg',
      theme: {
        primaryColor: '#dc2626',
        secondaryColor: '#991b1b',
      },
    },
  };

  return partners[slug] || null;
}

// Fonction pour récupérer les produits du partenaire
async function getPartnerProducts(partnerId: string): Promise<Product[]> {
  // TODO: Appeler votre API
  // const res = await fetch(`https://api.ecommerce-bni.com/partners/${partnerId}/products`);
  // return res.json();

  // Données mockées
  return [
    {
      id: '1',
      name: 'Smartphone XYZ',
      price: 350000,
      image: '/products/phone.jpg',
      partnerId,
    },
    {
      id: '2',
      name: 'Ordinateur portable ABC',
      price: 550000,
      image: '/products/laptop.jpg',
      partnerId,
    },
  ];
}

export default async function PartnerShopPage({
  params,
}: {
  params: { slug: string };
}) {
  const partner = await getPartner(params.slug);

  if (!partner) {
    notFound();
  }

  const products = await getPartnerProducts(partner.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Bannière personnalisée du partenaire */}
      <div
        className="h-64 bg-cover bg-center relative"
        style={{
          backgroundColor: partner.theme.primaryColor,
          backgroundImage: `url(${partner.banner})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">{partner.name}</h1>
            <p className="text-xl">{partner.description}</p>
          </div>
        </div>
      </div>

      {/* Contenu de la boutique */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* En-tête boutique */}
        <div className="flex items-center gap-6 mb-12">
          <div
            className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center"
            style={{ borderColor: partner.theme.primaryColor, borderWidth: 4 }}
          >
            <span className="text-2xl font-bold" style={{ color: partner.theme.primaryColor }}>
              {partner.name.charAt(0)}
            </span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{partner.name}</h2>
            <p className="text-gray-600 mt-2">{products.length} produits disponibles</p>
          </div>
        </div>

        {/* Catalogue produits */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id}>
              <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
              <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
              <p className="text-2xl font-bold mb-4" style={{ color: partner.theme.primaryColor }}>
                {product.price.toLocaleString('fr-SN')} FCFA
              </p>
              <Button
                variant="primary"
                className="w-full"
                style={{
                  backgroundColor: partner.theme.primaryColor,
                }}
              >
                Ajouter au panier
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// Générer les métadonnées dynamiques
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const partner = await getPartner(params.slug);

  if (!partner) {
    return {
      title: 'Boutique introuvable',
    };
  }

  return {
    title: `${partner.name} - BNI eCommerce`,
    description: partner.description,
  };
}
