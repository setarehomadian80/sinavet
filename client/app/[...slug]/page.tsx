import { Suspense } from "react";
import ProductList from "@/features/products/components/productsList";

interface CategoryPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

async function CategoryContent({
  params,
}: CategoryPageProps) {
  const { slug } = await params;

  const href = `/${slug.join("/")}`;

  return <ProductList href={href} />;
}

export default function CategoryPage({
  params,
}: CategoryPageProps) {
  return (
    <main
      dir="rtl"
      className="mx-auto max-w-7xl px-4 py-10"
    >
      <Suspense fallback={<div>در حال بارگذاری...</div>}>
        <CategoryContent params={params} />
      </Suspense>
    </main>
  );
}