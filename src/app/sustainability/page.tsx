import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Устойчивое развитие', 'Наш подход к ответственности');

export default function Page() {
  return (
    <InfoPage
      title='Устойчивое развитие'
      description='Наш подход к ответственности'
      body={[
    'Мы стремимся к более ответственному производству и упаковке.',
    'Материалы и поставщики будут подробно описаны в следующих обновлениях.'
      ]}
    />
  );
}
