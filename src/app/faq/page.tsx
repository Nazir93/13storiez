import InfoPage, { buildInfoMetadata } from "@/components/InfoPage";

export const metadata = buildInfoMetadata('Вопросы и ответы', 'Частые вопросы покупателей');

export default function Page() {
  return (
    <InfoPage
      title='Вопросы и ответы'
      description='Частые вопросы покупателей'
      body={[
    'Как оформить заказ? Добавьте товары в корзину — оформление заказа появится в следующих релизах.',
    'Как отследить заказ? Статус появится в личном кабинете после подключения логистики.',
    'Как связаться с поддержкой? Используйте страницу «Контакты».'
      ]}
    />
  );
}
