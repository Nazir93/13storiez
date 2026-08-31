import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Карьера', 'Работа в ARSHAEVY');

export default function Page() {
  return (
    <InfoPage
      title='Карьера'
      description='Работа в ARSHAEVY'
      body={[
    'Мы растём и ищем талантливых людей. Актуальные вакансии появятся здесь.'
      ]}
    />
  );
}
