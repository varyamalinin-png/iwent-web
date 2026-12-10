# ДЗ №1. HTML + CSS — вёрстка веб-приложения GreenNest

GreenNest — веб-приложение для садоводов: каталог семян, обмен семенами, подписка на сезонные наборы, запись на садовые услуги, трекер растений, программа эко-баллов, корзина, вход и регистрация.

**Исходные макеты:** [GreenNest — Figma Community](https://www.figma.com/community/file/1623942260962687765/greenest)

**Вёрстка (живые страницы):** https://varyamalinin-png.github.io/iwent-web/

**Исходники вёрстки:** [index.html](index.html) и остальные файлы в этой ветке

## Экраны

| Экран в макете | Страница |
|---|---|
| HOME PAGE | [index.html](index.html) |
| Seeds | [seeds.html](seeds.html) |
| Seed Exchange program | [seed-exchange.html](seed-exchange.html) |
| Subscription Box | [subscription.html](subscription.html) |
| Subscription payment | [subscription-payment.html](subscription-payment.html) |
| Gardening Services | [services.html](services.html) |
| Book Services | [book-service.html](book-service.html) |
| Plant tracker | [plant-tracker.html](plant-tracker.html) |
| Add new plant | [add-plant.html](add-plant.html) |
| Fertilizers | [fertilizers.html](fertilizers.html) |
| Eco Points | [eco-points.html](eco-points.html) |
| Cart | [cart.html](cart.html) |
| Sign in | [sign-in.html](sign-in.html) |
| Join GreenNest | [sign-up.html](sign-up.html) |

Страницы связаны между собой: меню, кнопки и ссылки ведут на соответствующие экраны.

## Структура проекта

```
index.html, *.html   — страницы приложения
css/styles.css       — общие стили
img/                 — изображения и иконки из макета
```

## Выполнение критериев

| Критерий | Реализация |
|---|---|
| Ссылка на вёрстку и исходные макеты | В начале этого файла |
| Семантические теги | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `form`, `fieldset` / `legend`, `label`, `output`, `time`, `dl` / `dt` / `dd`, списки `ul` для карточек и меню |
| CSS-переменные | Блок `:root` в начале `css/styles.css`: палитра, градиенты, шрифт, шкала размеров текста, ширина контейнера, отступы, радиусы, тени. Ширина полосы прогресса задаётся переменной `--value`, число колонок формы — `--cols` |
| Стили задаются классами | Все компоненты стилизуются через классы (БЭМ). Селекторы по тегам используются только в базовом сбросе |
| Названия классов по бизнес-смыслу | `seed-card`, `catalog-filters`, `offer-card`, `plan-card`, `order-summary`, `payment-method`, `service-card`, `booking-card`, `plant-card`, `impact-card`, `reward-card`, `activity-list`, `milestone`, `fertilizer-card`, `assistant-chat`, `empty-state`, `cart-link` |
| Flex / Grid | Grid: сетки карточек (семена, услуги, растения, награды, предложения обмена, тарифы), каталог с фильтрами, раскладка страницы эко-баллов, строки форм, подвал. Flex: шапка и меню, кнопки, заголовки страниц, содержимое карточек |
| Соответствие макету | Структура экранов, тексты, изображения, цвета и пропорции перенесены из макета |
| Адаптивность | ≥ 1024 px — десктоп по макету; 768–1023 px — планшет: меню в бургере (чистый CSS), сетки в 2 колонки, фильтры каталога над карточками; < 768 px — мобильная версия в одну колонку |

## Запуск

Открыть `index.html` в браузере, сборка не требуется.

## ДЗ №2. JavaScript

Запуск из корня ветки: `python3 -m http.server 8000`, затем http://localhost:8000/.

- Каталог строит карточки из массива товаров. Поиск, категория, максимальная цена и свойства обновляют выдачу по мере ввода.
- В корзине можно изменить количество и удалить позиции. Сумма пересчитывается, денежные значения хранятся в центах.
- Трекер создаёт карточки по данным формы и записывает полив. Корзина, фильтры и растения сохраняются в пределах сессии вкладки.
- `js/data.mjs` описывает данные, `js/state.mjs` хранит состояние, `js/catalog.mjs` и `js/garden.mjs` обслуживают интерфейс.

## ДЗ №3. Browser API

`js/state.mjs` использует Web Storage API (`localStorage`). Корзина, фильтры и журнал полива остаются после закрытия и повторного открытия страницы. Повреждённые или отсутствующие данные заменяются исходными. При запрете записи каталог и текущий экран остаются интерактивными, а форма добавления растения сообщает об ошибке и сохраняет введённые поля.

Проверка: добавьте базилик в корзину, создайте растение, отметьте полив и переоткройте страницу в том же браузере. Для проверки восстановления запишите в ключ `greennest-garden-v1` некорректный JSON и обновите страницу.
