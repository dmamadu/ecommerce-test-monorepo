export interface Partner {
  id: string;
  slug: string; // URL unique (boutique-a, boutique-b)
  name: string;
  email: string;
  phone: string;
  description: string;
  logo?: string;
  banner?: string;

  // Thème personnalisable
  theme: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily?: string;
  };

  // Statut
  status: 'active' | 'pending' | 'suspended';
  verified: boolean;

  // Informations légales
  siret?: string;
  address: string;
  city: string;
  country: string;

  // Dates
  createdAt: Date;
  updatedAt: Date;
}
