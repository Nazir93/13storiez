import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Истории', 'Истории бренда');

export default function Page() {
  return (
    <InfoPage
      title='Истории'
      description='Истории бренда'
      body={[
    'Здесь будут редакционные материалы и истории коллекций ARSHAEVY.'
      ]}
    />
  );
}
