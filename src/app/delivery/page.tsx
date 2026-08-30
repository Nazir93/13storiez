import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Доставка', 'Условия доставки заказов ARSHAEVY');

export default function Page() {
  return (
    <InfoPage
      title='Доставка'
      description='Условия доставки заказов ARSHAEVY'
      body={[
    'Мы доставляем заказы по России и СНГ. Сроки зависят от региона и выбранного способа.',
    'Точные тарифы появятся после подключения службы доставки.'
      ]}
    />
  );
}
