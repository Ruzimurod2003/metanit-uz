# Документация / Documentation

Эта папка содержит всю техническую документацию для различных технологий и языков программирования.

## Структура

```
docs/
├── csharp/                    # Документация по C#
│   ├── introduction/          # Введение в C#
│   │   ├── start/            # Начальные темы
│   │   │   ├── begin.tsx     # Начало работы
│   │   │   └── install.tsx   # Установка
│   │   └── functions/        # Функции
│   │       ├── arifmetik-functions.tsx
│   │       └── logic-functions.tsx
│   ├── ef-core/              # Entity Framework Core
│   │   └── ef-core-start/
│   │       └── start.tsx
│   └── gtk/                  # GTK документация
│       └── fixed-container.tsx
└── components/               # Вспомогательные компоненты (в корне проекта)
    └── docs/
        ├── DocLayout.tsx     # Основной макет страницы
        ├── CodeBlock.tsx     # Блок кода
        └── DocImage.tsx      # Компонент изображения
```

## Использование

### Создание новой документации

1. Создайте новый TSX файл в соответствующей категории
2. Импортируйте необходимые компоненты:

```tsx
import DocLayout from '@/components/docs/DocLayout';
import CodeBlock from '@/components/docs/CodeBlock';
import DocImage from '@/components/docs/DocImage';
```

3. Используйте `DocLayout` как обёртку:

```tsx
export default function MyDocPage() {
  return (
    <DocLayout title="Заголовок" lastUpdate="20.04.2025">
      <p>Ваш контент...</p>
      <CodeBlock code="console.log('Hello');" language="javascript" />
    </DocLayout>
  );
}
```

### Компоненты

#### DocLayout
Основной макет для страниц документации.

**Props:**
- `title` (string): Заголовок страницы
- `lastUpdate` (string, optional): Дата последнего обновления
- `children` (ReactNode): Содержимое страницы

#### CodeBlock
Блок для отображения кода с подсветкой синтаксиса.

**Props:**
- `code` (string): Код для отображения
- `language` (string, optional): Язык программирования (по умолчанию 'csharp')

#### DocImage
Компонент для отображения изображений в документации.

**Props:**
- `src` (string): Путь к изображению
- `alt` (string): Альтернативный текст
- `width` (number, optional): Ширина (по умолчанию 800)
- `height` (number, optional): Высота (по умолчанию 600)

## Добавление новой категории

1. Создайте новую папку в `docs/` (например, `docs/python/`)
2. Создайте подкатегории по необходимости
3. Добавьте TSX файлы с документацией

## Маршруты

Чтобы сделать документацию доступной через URL, создайте соответствующие страницы в папке `app/`:

```
app/docs/csharp/introduction/start/begin/page.tsx
```

Содержимое страницы:

```tsx
export { default } from '@/docs/csharp/introduction/start/begin';
```

Или можно использовать динамическую маршрутизацию для автоматической загрузки документов.

## Примеры

См. существующие файлы:
- [docs/csharp/introduction/start/begin.tsx](./csharp/introduction/start/begin.tsx)
- [docs/csharp/gtk/fixed-container.tsx](./csharp/gtk/fixed-container.tsx)

## Стилизация

Все компоненты используют Tailwind CSS для стилизации. Класс `prose` применяется автоматически в `DocLayout` для красивого отображения типографики.

## Изображения

Храните изображения в папке `public/pics/` и ссылайтесь на них так:

```tsx
<DocImage src="/pics/2.13.png" alt="Описание" />
```
