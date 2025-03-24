// app/products/[id]/page.tsx
import ProductDetails from '@/components/Product/ProductDetail';

interface ProductPageProps {
  params: {
    id: string;
  };
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const id = params?.id;
  if (!id) {
    return <div>Продукт не найден или ID отсутствует.</div>;
  }

  try {
    // Запрашиваем данные о продукте
    const response = await fetch(`http://localhost:5000/api/products/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Ошибка загрузки продукта (статус ${response.status})`);
    }

    const productData = await response.json();
    return (
      <ProductDetails productData={productData} />
    );
  } catch (error) {
    console.error('Ошибка загрузки продукта:', error);
    return <div>Произошла ошибка при загрузке данных о продукте.</div>;
  }
};

export default ProductPage;
