import { ThemeProvider } from '@ecommerce-bni/ui';
import {getPartner} from "@/app/shop/[slug]/page";

export default async function ShopLayout({
                                           children,
                                           params,
                                         }: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const partner = await getPartner(params.slug);

  return (
    <ThemeProvider theme={partner!.theme}>
      {children}
    </ThemeProvider>
  );
}
