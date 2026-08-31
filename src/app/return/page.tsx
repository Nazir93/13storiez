import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Возврат', 'Правила возврата и обмена');

export default function Page() {
  return (
    <InfoPage
      title='Возврат'
      description='Правила возврата и обмена'
      body={[
    'Вернуть товар можно в течение 14 дней с момента получения.',
    'Товар должен сохранить бирки и товарный вид.',
    'После проверки мы оформим возврат средств тем же способом оплаты.'
      ]}
    />
  );
}
