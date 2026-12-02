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

Готові архіви можна завантажити зі сторінки [Releases](https://github.com/ashleygraveslover/ExamPasser/releases):

- `ExamPasser-chrome.zip` — для Chrome;
- `ExamPasser-opera.zip` — для Opera GX.

Для Chrome або Opera розпакуй завантажений ZIP, відкрий сторінку розширень браузера, увімкни **Developer mode** і натисни **Load unpacked**. Вибери розпаковану папку, у якій лежить `manifest.json`. За бажанням закріпи ExamPasser на панелі браузера.

Щоб завантажити копію для розроблення з цього репозиторію:

1. Завантаж або клонуй цей репозиторій.
2. Скопіюй `manifest.chrome.json` у нову папку як `manifest.json` для Chrome або `manifest.opera.json` як `manifest.json` для Opera GX.
3. Відкрий `chrome://extensions` у Chrome або `opera://extensions` в Opera GX.
4. Увімкни **Developer mode**.
5. Натисни **Load unpacked** і вибери підготовлену папку.
6. Закріпи ExamPasser на панелі браузера.

Не переміщуй і не видаляй вибрану папку.

## Встановлення у Firefox або Zen Browser

Завантаж `FireFox_signed.xpi` зі сторінки [Releases](https://github.com/ashleygraveslover/ExamPasser/releases), коли там з’явиться підписаний пакет відповідної версії. XPI підписаний Mozilla і встановлюється безпосередньо у Firefox або Zen Browser. `ExamPasser-firefox.zip` містить файли розширення в корені архіву для тимчасового встановлення або розроблення.

1. Відкрий `about:addons`.
2. Натисни шестерню → **Install Add-on From File**.
3. Вибери відповідний за версією `FireFox_signed.xpi` зі сторінки Releases, коли він буде доступний.

## Керування

Стандартні клавіші залежать від браузера:

| Браузер | Аналіз | Альтернативний аналіз | Видалення |
| --- | --- | --- | --- |
| Chrome | `Alt+X` | `Alt+Shift+Q` | `Alt+M` |
| Opera / Opera GX | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |
| Firefox / Zen | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |

Клавіші можуть конфліктувати зі сполученнями браузера або сайтів. У Chrome та Opera змінюй їх на сторінці сполучень клавіш розширень; у Firefox і Zen відкрий `about:addons` → меню шестірні → **Керування сполученнями клавіш**. У Chrome та Opera налаштування клавіш також доступне у вікні ExamPasser.

- Ручний режим запускає аналіз за гарячою клавішею.
- Автоматичний режим запускає аналіз через вибраний інтервал.

## Структура проєкту

- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `background.js` — фонова логіка, скриншоти, розклад і запити до Gemini.
- `content.js` — ізольований оверлей відповіді.
- `popup.html` — інтерфейс налаштувань.
- `popup.js` — логіка налаштувань, локалізація та збереження даних.
- `icon.svg` і `icon-*.png` — іконки розширення.
- `FireFox_signed.xpi` — підписаний пакет Firefox для швидкого встановлення, коли він доступний для цієї версії.

## Історія змін

Див. [CHANGELOG.md](CHANGELOG.md).

## Приватність

Скриншот надсилається до Google Gemini API лише після запуску аналізу. Власного сервера ExamPasser не має. API-ключ та інші налаштування зберігаються в локальному сховищі браузера.

## Ліцензія

ExamPasser поширюється за [ExamPasser Personal Use License](LICENSE.md).

Особисте некомерційне використання незміненого розширення дозволено. Копіювання, зміна, розповсюдження, продаж або публікація розширення потребують попереднього письмового дозволу правовласника.
