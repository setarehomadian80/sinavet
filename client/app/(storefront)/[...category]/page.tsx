// Catch-all Route
import { notFound } from "next/navigation";
import ProductsPage from "@/features/products/components/ProductsPage";

interface PageProps {
  params: Promise<{
    category: string[];
  }>;
}

export default async function Page({ params }: PageProps) {
  const { category } = await params;

  if (category[0] !== "dog" && category[0] !== "cat") {
    notFound();
  }

  const href = "/" + category.join("/");

  return <ProductsPage key={href} href={href} />;
}
