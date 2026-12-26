// Данные, которые меняет сотрудник ресторана: сезон, часы, меню, блюда и новости.
// season: "summer" или "winter". Карточки news скрываются сами после даты until (ГГГГ-ММ-ДД).
const content = {
  "season": "summer",
  "hours": {
    "winter": ["12:00", "23:00"],
    "summer": ["10:00", "00:00"]
  },
  "menus": {
    "main": { "title": "Основное меню", "date": "", "available": true },
    "kids": { "title": "Детское меню", "date": "", "available": false },
    "bar": { "title": "Барная карта", "date": "20.12.2026", "available": true }
  },
  "dishes": [
    { "photo": "urchins", "title": "Арктический сет", "note": "Шесть морских ежей", "price": 2550 },
    { "photo": "meze", "title": "Сет мезе с питой", "note": "Шесть видов, удобно делить на всех", "price": 1250 },
    { "photo": "mussels", "title": "Мидии", "note": "В белом вине или томатном соусе", "price": 1350 },
    { "photo": "soup", "title": "Zuppa di pesce", "note": "Итальянский рыбный суп", "price": 1590 },
    { "photo": "oysters", "title": "Дальневосточные устрицы", "note": "Дюжина", "price": 5900 },
    { "photo": "snails", "title": "Улитки", "note": "За 100 г", "price": 1490 }
  ],
  "max": "",
  "news": []
}
