import ProductDetails from "@/components/Product/ProductDetail";
import { apiUrl } from "@/lib/api";

interface ProductPageProps {
  params: Promise<{ id: string }> | { id: string };
}

async function resolveParams(
  params: ProductPageProps["params"]
): Promise<{ id: string }> {
  return await Promise.resolve(params);
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const { id } = await resolveParams(params);

  if (!id) {
    return <div>Продукт не найден или ID отсутствует.</div>;
  }

  try {
    const response = await fetch(apiUrl(`/api/products/${id}`), {
      cache: "no-store",
    });

    if (!response.ok) {
      if (response.status === 404) {
        return <div>Продукт не найден.</div>;
      }
      throw new Error(`Ошибка загрузки продукта (статус ${response.status})`);
    }

    const productData = await response.json();
    return <ProductDetails productData={productData} />;
  } catch (error) {
    console.error("Ошибка загрузки продукта:", error);
    return <div>Произошла ошибка при загрузке данных о продукте.</div>;
  }
};

export default ProductPage;
