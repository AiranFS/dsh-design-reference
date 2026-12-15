<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Сравнивайте стили на одном экране в DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/actions/workflows/check.yml"><img alt="Check plugin" src="https://github.com/AiranFS/dsh-design-reference/actions/workflows/check.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Русский</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#быстрый-старт">Быстрый старт</a> · <a href="#обзор-галереи">Предпросмотр</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Сообщить о проблеме</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## О проекте

Плагин DSH Design Reference добавляет в **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH)** галерею из 134 дизайн-референсов, доступных без подключения к сети. Интерфейс переведён на 12 языков. Сравните цвета, типографику и отступы на одном и том же макете, а затем скопируйте параметры оформления и ссылку на источник в формате JSON.

## Быстрый старт

### Установка с помощью агента

Отправьте эту фразу агенту с доступом к вашему компьютеру. [Инструкция для агента (на английском)](agent-install.md)

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Установка вручную

Понадобятся Node.js 24 и профиль DSH Web или Desktop с включёнными инструментами, навыками и веб-сервером.

1. Скачайте файл `.tgz` со [страницы последнего выпуска](https://github.com/AiranFS/dsh-design-reference/releases/latest) и переименуйте его в `dsh-design-reference.tgz`.
2. Откройте терминал в папке загрузок. Если вы используете другой профиль, замените `desktop` в команде на имя своего профиля.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Если требуется ручная активация, включите плагин в разделе «Плагины» и обновите интерфейс DSH. На боковой панели выберите **«Дизайн-референсы»** над разделом **«Рабочая область»**. Галерея откроется на отдельной странице в основной области окна.

## Обзор галереи

На снимках экрана показана галерея из основной ветки репозитория. Набор функций в выпуске на GitHub может отличаться.

![Галерея с результатами поиска, цветовой палитрой и примером макета](gallery.png)

Сравните оформление [Linear](linear.png) и [Airbnb](airbnb.png) или посмотрите, как выглядит [эффект матового стекла](glass.png).

- Введите в поиске **Linear** или `#5e6ad2` и выберите карточку. Стиль применится ко всей галерее. Разверните графики, форму и список, чтобы сравнить оформление на одних и тех же данных.
- Используйте тему DSH или выберите светлую либо тёмную тему. Эти настройки действуют только в галерее. Если в DSH установлены обои, можно переключаться между эффектом матового стекла и сплошным фоном.
- Скопируйте параметры в формате JSON. Чтобы прочитать раздел исходного `DESIGN.md`, сначала проверьте кеш и при необходимости загрузите документ с GitHub. При желании сохраните референс для проекта. Это изменит только порядок результатов поиска.

## Локальная проверка

Используйте Node.js 24 и версию pnpm, указанную в поле `packageManager` файла [package.json](../package.json). Для браузерных тестов нужен Chrome. Выполните команды в корне репозитория.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Откройте локальный адрес, который появится в терминале. По очереди выберите две карточки и убедитесь, что оформление меняется во всей галерее. Остановите сервер предпросмотра сочетанием **Ctrl+C** и создайте локальный пакет.

~~~sh
npm pack
~~~

## Структура каталогов

| Каталог | Содержимое |
| --- | --- |
| [src/client/](../src/client/) | Галерея, навигация и примеры |
| [src/core/](../src/core/) | Индексация, поиск и кеш |
| [src/host/](../src/host/) | Инструменты и интеграция с DSH Web |
| [src/locales/](../src/locales/) · [skills/](../skills/) | Переводы и инструкции для агента |
| [data/](../data/) | Локальный индекс и метаданные источников |
| [scripts/](../scripts/) · [tests/](../tests/) | Предпросмотр, проверка пакета и тесты |

## Исходный проект и изменения

В основу индекса вошли материалы [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) из коммита [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Из исходных документов проект извлекает параметры оформления, сведения о расположении разделов и данные об авторах. Плагин добавляет локальный поиск, интерактивные примеры и интеграцию с DSH. Полные тексты документов остаются в исходном репозитории.

Код плагина распространяется по [лицензии MIT](../LICENSE). В [уведомлениях о сторонних материалах](../THIRD-PARTY.txt) сохранены текст лицензии MIT и сведения об авторских правах VoltAgent. Дополнительные условия указаны в соответствующих источниках. Названия продуктов и товарные знаки принадлежат их владельцам.
