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

Скачай ZIP для своего браузера из последнего релиза. [Releases](https://github.com/ashleygraveslover/ExamPasser/releases)

- Chrome [ExamPasser-chrome.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-chrome.zip)
- Opera GX [ExamPasser-opera.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-opera.zip)

Для Chrome или Opera распакуй скачанный ZIP, открой страницу расширений браузера, включи **Developer mode** и нажми **Load unpacked**. Выбери распакованную папку с файлом `manifest.json`. При желании закрепи ExamPasser на панели браузера.

Чтобы загрузить копию для разработки из этого репозитория:

1. Скачай или клонируй этот репозиторий.
2. В папке с репозиторием скопируй манифест своего браузера под именем `manifest.json`. [Манифест Chrome](manifest.chrome.json) · [Манифест Opera](manifest.opera.json)
3. Открой `chrome://extensions` в Chrome или `opera://extensions` в Opera GX.
4. Включи **Developer mode**.
5. Нажми **Load unpacked** и выбери подготовленную папку.
6. Закрепи ExamPasser на панели браузера.

Не перемещай и не удаляй выбранную папку.

## Установка в Firefox или Zen Browser

1. Скачай актуальный пакет для Firefox. [ExamPasser-firefox.zip](https://github.com/ashleygraveslover/ExamPasser/releases/latest/download/ExamPasser-firefox.zip)
2. Открой `about:debugging#/runtime/this-firefox`.
3. Нажми **Load Temporary Add-on…** и выбери ZIP. Расширение будет работать до перезапуска браузера.

Для постоянной установки версии `1.0.5.1` скачай XPI, подписанный Mozilla. В `about:addons` открой меню шестерёнки, выбери **Install Add-on From File** и укажи скачанный файл. [FireFox_signed.xpi для v1.0.5.1](https://github.com/ashleygraveslover/ExamPasser/releases/download/v1.0.5.1/FireFox_signed.xpi)

## Управление

| Действие | Клавиша по умолчанию |
| --- | --- |
| Запуск анализа | `Z` |
| Скрыть / показать ответы | `X` |
| Прозрачнее | `C` |
| Менее прозрачно | `V` |
| Удаление | `M` |

В разделе **Управление** нажми на поле и введи новое сочетание, чтобы сохранить его. Кнопка **×** очищает поле, а **Сбросить по умолчанию** восстанавливает все пять сочетаний. Горячие клавиши работают, когда в фокусе поддерживаемая вкладка или окно расширения. Сочетание для удаления срабатывает при установленном флажке **Включить самоудаление**.

- Ручной режим запускает анализ по горячей клавише.
- Автоматический режим запускает анализ через выбранный интервал.

## Структура проекта

- `manifest.chrome.json` — manifest для Chrome.
- `manifest.opera.json` — manifest для Opera/Opera GX.
- `manifest.firefox.json` — manifest для Firefox/Zen Browser.
- `background.js` — фоновая логика, скриншоты, расписание и запросы к Gemini.
- `content.js` — изолированный оверлей ответа.
- `hotkeys.js` — общие для окна расширения и скрипта страницы настройки и обработка горячих клавиш.
- `popup.html` — интерфейс настроек.
- `popup.js` — логика настроек, локализация и сохранение данных.
- `icon.svg` и `icon-*.png` — иконки расширения.
- `FireFox_signed.xpi` — подписанный пакет Firefox версии `1.0.5.1`.

## История изменений

См. [CHANGELOG.md](CHANGELOG.md).

## Приватность

Скриншот отправляется в Google Gemini API только после запуска анализа. Собственного сервера у ExamPasser нет. API-ключ и остальные настройки хранятся в локальном хранилище браузера.

## Лицензия

ExamPasser распространяется по [ExamPasser Personal Use License](LICENSE.md).

Личное некоммерческое использование неизменённого расширения разрешено. Копирование, изменение, распространение, продажа или публикация расширения требуют предварительного письменного разрешения правообладателя.
