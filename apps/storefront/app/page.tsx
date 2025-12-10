// import Image from "next/image";
//
// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


// import { Button, Card } from '@ecommerce-bni/ui';
//
// export default function Home() {
//   return (
//     <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-5xl font-bold text-blue-900 mb-8 text-center">
//           Storefront BNI
//         </h1>
//
//         <Card title="Bienvenue sur la plateforme e-commerce BNI" className="mb-6">
//           <p className="text-gray-600 mb-4">
//             Découvrez les produits de nos partenaires commerciaux certifiés.
//           </p>
//           <div className="flex gap-4">
//             <Button variant="primary" size="lg">
//               Voir les produits
//             </Button>
//             <Button variant="secondary" size="lg">
//               En savoir plus
//             </Button>
//           </div>
//         </Card>
//
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card title="Électronique">
//             <p className="text-gray-600 text-sm">
//               Smartphones, ordinateurs, et accessoires
//             </p>
//             <Button variant="primary" size="sm" className="mt-4 w-full">
//               Explorer
//             </Button>
//           </Card>
//
//           <Card title="Mode">
//             <p className="text-gray-600 text-sm">
//               Vêtements, chaussures et accessoires
//             </p>
//             <Button variant="primary" size="sm" className="mt-4 w-full">
//               Explorer
//             </Button>
//           </Card>
//
//           <Card title="Maison">
//             <p className="text-gray-600 text-sm">
//               Meubles, décoration et électroménager
//             </p>
//             <Button variant="primary" size="sm" className="mt-4 w-full">
//               Explorer
//             </Button>
//           </Card>
//         </div>
//       </div>
//     </main>
//   );
// }

// import { Button, Card } from '@ecommerce-bni/ui';
//
// export default function Home() {
//   return (
//     <main className="min-h-screen bg-gray-100 p-8">
//       <div className="max-w-4xl mx-auto space-y-6">
//         <h1 className="text-4xl font-bold text-blue-900">Test Tailwind</h1>
//
//         {/* Test 1 : Classes Tailwind directes dans l'app */}
//         <div className="bg-white p-6 rounded-lg shadow">
//           <p className="text-red-600 font-bold">
//             ✓ Ce texte devrait être ROUGE (Tailwind fonctionne dans l'app)
//           </p>
//         </div>
//
//         {/* Test 2 : Composants du package ui */}
//         <Card title="Test Card du package">
//           <p className="mb-4">Si cette carte a un fond blanc et une ombre, Tailwind fonctionne dans le package ui</p>
//
//           <div className="space-y-3">
//             <Button variant="primary">
//               Bouton Primary (devrait être bleu)
//             </Button>
//             <Button variant="secondary">
//               Bouton Secondary (devrait être gris)
//             </Button>
//             <Button variant="danger">
//               Bouton Danger (devrait être rouge)
//             </Button>
//           </div>
//         </Card>
//       </div>
//     </main>
//   );
// }


import Link from 'next/link';
import { Card, Button } from '@ecommerce-bni/ui';

const featuredPartners = [
  {
    slug: 'boutique-a',
    name: 'Boutique Électronique Pro',
    description: 'Électronique et high-tech',
    productsCount: 145,
  },
  {
    slug: 'boutique-b',
    name: 'Mode & Style Sénégal',
    description: 'Mode et accessoires',
    productsCount: 89,
  },
  {
    slug: 'boutique-c',
    name: 'Maison & Déco',
    description: 'Meubles et décoration',
    productsCount: 234,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Marketplace BNI
          </h1>
          <p className="text-xl mb-8">
            Découvrez les boutiques de nos partenaires certifiés
          </p>
          <Button variant="secondary" size="lg">
            Explorer toutes les boutiques
          </Button>
        </div>
      </div>

      {/* Liste des boutiques */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Boutiques en vedette</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPartners.map((partner) => (
            <Link
              key={partner.slug}
              href={`/shop/${partner.slug}`}
              className="block transition-transform hover:scale-105"
            >
              <Card>
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4"></div>
                <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
                <p className="text-gray-600 mb-4">{partner.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {partner.productsCount} produits
                  </span>
                  <Button variant="primary" size="sm">
                    Visiter →
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
