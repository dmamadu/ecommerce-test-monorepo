export interface Product {
  id: string;
  partnerId: string; // ← Lien avec le partenaire
  name: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  category: string;

  // Statut
  status: 'active' | 'draft' | 'out_of_stock';

  // SEO
  slug: string;

  createdAt: Date;
  updatedAt: Date;
}
