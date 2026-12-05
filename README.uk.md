# ExamPasser

> Мінімалістичне кросбраузерне розширення для аналізу видимої частини екрана за допомогою Gemini API.

ExamPasser робить скриншот поточної вкладки вручну або за розкладом, надсилає його до Gemini та показує компактну відповідь у правому нижньому куті сторінки.

**Мови:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Можливості

- Manifest V3.
- Підтримка Chrome, Opera/Opera GX, Firefox і Zen Browser.
- Аналіз видимої області вкладки.
- Ручний режим за гарячою клавішею.
- Автоматичний режим з інтервалом від 20 секунд.
- Компактний оверлей із закритим Shadow DOM.
- Українська, російська та англійська мови інтерфейсу.
- Швидка модель `gemini-3.5-flash-lite`.
- Налаштування прозорості відповіді.
- API-ключ і налаштування зберігаються локально.

## Отримання API-ключа

1. Відкрий [Google AI Studio](https://aistudio.google.com/apikey).
2. Увійди у Google-акаунт.
3. Натисни **Create API key**.
4. Скопіюй ключ і встав його в ExamPasser.
5. Налаштування зберігаються автоматично.

Не публікуй і не передавай API-ключ. Кожен користувач має використовувати власний ключ.

## Встановлення у Chrome або Opera GX

Завантаж ZIP для свого браузера з останнього релізу. [Releases](https://github.com/ashleygraveslover/ExamPasser/releases)

- Chrome [ExamPasser-chrome.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-chrome.zip)
- Opera GX [ExamPasser-opera.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-opera.zip)

Для Chrome або Opera розпакуй завантажений ZIP, відкрий сторінку розширень браузера, увімкни **Developer mode** і натисни **Load unpacked**. Вибери розпаковану папку, у якій лежить `manifest.json`. За бажанням закріпи ExamPasser на панелі браузера.

Щоб завантажити копію для розроблення з цього репозиторію:

1. Завантаж або клонуй цей репозиторій.
2. У папці з репозиторієм скопіюй маніфест свого браузера під назвою `manifest.json`. [Маніфест Chrome](manifest.chrome.json) · [Маніфест Opera](manifest.opera.json)
3. Відкрий `chrome://extensions` у Chrome або `opera://extensions` в Opera GX.
4. Увімкни **Developer mode**.
5. Натисни **Load unpacked** і вибери підготовлену папку.
6. Закріпи ExamPasser на панелі браузера.

Не переміщуй і не видаляй вибрану папку.

## Встановлення у Firefox або Zen Browser

1. Завантаж актуальний пакет для Firefox. [ExamPasser-firefox.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-firefox.zip)
2. Відкрий `about:debugging#/runtime/this-firefox`.
3. Натисни **Load Temporary Add-on…** і вибери ZIP. Розширення працюватиме до перезапуску браузера.

Для постійного встановлення версії `1.0.5.1` завантаж XPI, підписаний Mozilla. У `about:addons` відкрий меню шестерні, вибери **Install Add-on From File** і вкажи завантажений файл. [FireFox_signed.xpi для v1.0.5.1](https://github.com/ashleygraveslover/ExamPasser/releases/download/v1.0.5.1/FireFox_signed.xpi)

## Керування

| Дія | Клавіша за замовчуванням |
| --- | --- |
| Запуск аналізу | `Z` |
| Приховати / показати відповіді | `X` |
| Прозоріше | `C` |
| Менш прозоро | `V` |
| Видалення | `M` |

У розділі **Керування** натисни на поле та введи нове сполучення, щоб зберегти його. Кнопка **×** очищає поле, а **Скинути за замовчуванням** відновлює всі п’ять сполучень. Гарячі клавіші працюють, коли у фокусі підтримувана вкладка або вікно розширення. Для клавіші видалення познач **Увімкнути самовидалення**.

- Ручний режим запускає аналіз за гарячою клавішею.
- Автоматичний режим запускає аналіз через вибраний інтервал.

## Структура проєкту

- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `background.js` — фонова логіка, скриншоти, розклад і запити до Gemini.
- `content.js` — ізольований оверлей відповіді.
- `hotkeys.js` — спільні для вікна розширення й скрипту сторінки налаштування та обробка гарячих клавіш.
- `popup.html` — інтерфейс налаштувань.
- `popup.js` — логіка налаштувань, локалізація та збереження даних.
- `icon.svg` і `icon-*.png` — іконки розширення.
- `FireFox_signed.xpi` — підписаний пакет Firefox версії `1.0.5.1`.

## Історія змін

Див. [CHANGELOG.md](CHANGELOG.md).

## Приватність

Скриншот надсилається до Google Gemini API лише після запуску аналізу. Власного сервера ExamPasser не має. API-ключ та інші налаштування зберігаються в локальному сховищі браузера.

## Ліцензія

ExamPasser поширюється за [ExamPasser Personal Use License](LICENSE.md).

Особисте некомерційне використання незміненого розширення дозволено. Копіювання, зміна, розповсюдження, продаж або публікація розширення потребують попереднього письмового дозволу правовласника.
