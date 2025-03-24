// routes/menuRoutes.js
import express from 'express';

const router = express.Router();

// Пример данных меню
const menuData = {
  mainMenu: [
    { id: 1, label: "New Year 2025", type: "category" },
    { id: 2, label: "Подарки", type: "subcategory" },
    { id: 3, label: "Новинки", type: "subcategory" },
    { id: 4, label: "Скоро в продаже", type: "subcategory" },
    { id: 5, label: "SALE", type: "category" },
    { id: 6, label: "Одежда", type: "subcategory" },
    { id: 7, label: "Обувь", type: "subcategory" },
    { id: 8, label: "Сумки и аксессуары", type: "subcategory" },
    { id: 9, label: "Home", type: "subcategory" },
    { id: 10, label: "Подборки", type: "subcategory" },
    { id: 11, label: "Капсула GI", type: "subcategory" },
  ],
  secondaryMenu: [
    { id: 1, label: "Подарочный сертификат" },
    { id: 2, label: "Истории" },
    { id: 3, label: "Приложение 12 STOREEZ" },
    { id: 4, label: "Магазины" },
    { id: 5, label: "Покупателям" },
  ],
};

router.get('/', (req, res) => {
  res.json(menuData);
});

export default router;
