# ExamPasser

> Минималистичное кроссбраузерное расширение для анализа видимой части экрана с помощью Gemini API.

ExamPasser делает скриншот текущей вкладки вручную или по расписанию, отправляет его в Gemini и показывает компактный ответ в правом нижнем углу страницы.

**Языки:** [English](README.md) · [Українська](README.uk.md) · [Русский](README.ru.md)

## Возможности

- Manifest V3.
- Поддержка Chrome, Opera/Opera GX, Firefox и Zen Browser.
- Анализ видимой области вкладки.
- Ручной режим по горячей клавише.
- Автоматический режим с интервалом от 20 секунд.
- Компактный оверлей с закрытым Shadow DOM.
- Украинский, русский и английский интерфейс.
- Быстрая модель `gemini-3.5-flash-lite`.
- Настройка прозрачности ответа.
- API-ключ и настройки хранятся локально.

## Как получить API-ключ

1. Открой [Google AI Studio](https://aistudio.google.com/apikey).
2. Войди в Google-аккаунт.
3. Нажми **Create API key**.
4. Скопируй ключ и вставь его в ExamPasser.
5. Настройки сохраняются автоматически.

Не публикуй и не передавай API-ключ. Каждый пользователь должен использовать собственный ключ.

## Установка в Chrome или Opera GX

Готовые архивы можно скачать на странице [Releases](https://github.com/ashleygraveslover/ExamPasser/releases):

- `ExamPasser-chrome.zip` — для Chrome;
- `ExamPasser-opera.zip` — для Opera GX.

Для Chrome или Opera распакуй скачанный ZIP, открой страницу расширений браузера, включи **Developer mode** и нажми **Load unpacked**. Выбери распакованную папку с файлом `manifest.json`. При желании закрепи ExamPasser на панели браузера.

Чтобы загрузить копию для разработки из этого репозитория:

1. Скачай или клонируй этот репозиторий.
2. Скопируй `manifest.chrome.json` в новую папку как `manifest.json` для Chrome или `manifest.opera.json` как `manifest.json` для Opera GX.
3. Открой `chrome://extensions` в Chrome или `opera://extensions` в Opera GX.
4. Включи **Developer mode**.
5. Нажми **Load unpacked** и выбери подготовленную папку.
6. Закрепи ExamPasser на панели браузера.

Не перемещай и не удаляй выбранную папку.

## Установка в Firefox или Zen Browser

Скачай `FireFox_signed.xpi` со страницы [Releases](https://github.com/ashleygraveslover/ExamPasser/releases), когда там появится пакет с соответствующей версией. XPI подписан Mozilla и устанавливается напрямую в Firefox или Zen Browser. `ExamPasser-firefox.zip` содержит файлы расширения в корне архива для временной установки или разработки.

1. Открой `about:addons`.
2. Нажми шестерёнку → **Install Add-on From File**.
3. Выбери подходящий по версии `FireFox_signed.xpi` со страницы Releases, когда он будет доступен.

## Управление

Стандартные клавиши зависят от браузера:

| Браузер | Анализ | Альтернативный анализ | Удаление |
| --- | --- | --- | --- |
| Chrome | `Alt+X` | `Alt+Shift+Q` | `Alt+M` |
| Opera / Opera GX | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |
| Firefox / Zen | `Alt+Q` | `Alt+Shift+Q` | `Alt+Shift+K` |

Сочетания клавиш могут конфликтовать с браузером или сайтами. В Chrome и Opera меняй их на странице сочетаний клавиш расширений; в Firefox и Zen открой `about:addons` → меню шестерёнки → **Управление сочетаниями клавиш**. В Chrome и Opera настройки клавиш также доступны в окне ExamPasser.

- Ручной режим запускает анализ по горячей клавише.
- Автоматический режим запускает анализ через выбранный интервал.

## Структура проекта

- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `background.js` — фоновая логика, скриншоты, расписание и запросы к Gemini.
- `content.js` — изолированный оверлей ответа.
- `popup.html` — интерфейс настроек.
- `popup.js` — логика настроек, локализация и сохранение данных.
- `icon.svg` и `icon-*.png` — иконки расширения.
- `FireFox_signed.xpi` — подписанный пакет Firefox для быстрой установки, когда он доступен для этой версии.

## История изменений

См. [CHANGELOG.md](CHANGELOG.md).

## Приватность

Скриншот отправляется в Google Gemini API только после запуска анализа. Собственного сервера у ExamPasser нет. API-ключ и остальные настройки хранятся в локальном хранилище браузера.

## Лицензия

ExamPasser распространяется по [ExamPasser Personal Use License](LICENSE.md).

Личное некоммерческое использование неизменённого расширения разрешено. Копирование, изменение, распространение, продажа или публикация расширения требуют предварительного письменного разрешения правообладателя.
