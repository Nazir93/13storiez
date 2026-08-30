import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Отзывы', 'Отзывы покупателей ARSHAEVY');

export default function Page() {
  return (
    <InfoPage
      title='Отзывы'
      description='Отзывы покупателей ARSHAEVY'
      body={[
    'Раздел отзывов в разработке. Скоро здесь появятся реальные отзывы о товарах и сервисе.'
      ]}
    />
  );
}
