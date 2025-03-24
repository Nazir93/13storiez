import { getCompleteLookByProductId } from '../models/CompleteLook.js';

// Контроллер для получения связанных продуктов
export const getCompleteLook = async (req, res) => {
    const productId = req.params.id;

    try {
        const completeLook = await getCompleteLookByProductId(productId);
        if (!completeLook || completeLook.length === 0) {
            return res.status(404).json({ message: 'Complete Look не найден' });
        }
        res.status(200).json(completeLook);
    } catch (error) {
        console.error('Ошибка получения Complete Look:', error);
        res.status(500).json({ error: 'Не удалось загрузить Complete Look' });
    }
};
