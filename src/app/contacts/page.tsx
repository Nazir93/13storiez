import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Контакты', 'Связаться с нами');

export default function Page() {
  return (
    <InfoPage
      title='Контакты'
      description='Связаться с нами'
      body={[
    'Email: hello@arshaevy.example',
    'Для прессы и партнёров используйте тот же адрес.',
    'Телефон и адреса магазинов добавим после открытия офлайн-точек.'
      ]}
    />
  );
}
