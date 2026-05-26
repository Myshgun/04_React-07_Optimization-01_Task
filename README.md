# Rick and Morty Universe — React приложение с оптимизациями

Интерактивное веб-приложение по вселенной Рика и Морти с системой авторизации, ленивой загрузкой страниц, бесконечным скроллом и обработкой ошибок.

## 📖 О проекте

Приложение позволяет исследовать вселенную Рика и Морти по трём категориям: персонажи, локации и эпизоды. Все страницы с данными защищены — доступ к ним возможен только после авторизации. Проект демонстрирует работу с **React Router** (навигация, вложенные маршруты, loaders, приватные маршруты), **React.lazy + Suspense** для code-splitting, **Error Boundary** для graceful error handling, **Intersection Observer** для infinite scroll и **публичное REST API** Rick and Morty.

## 🚀 Установка и запуск

```bash
git clone https://github.com/Myshgun/rick-and-morty-router.git
cd rick-and-morty-router
npm install
npm run dev
```

## 🧩 Используемые технологии

- **React 19** — библиотека для построения интерфейсов
- **React Router v7** — навигация и маршрутизация (data router)
- **React.lazy / Suspense** — code-splitting и ленивая загрузка страниц
- **Error Boundary** — классовый компонент для отлова ошибок в контенте
- **Intersection Observer** — бесконечный скролл для списков
- **Vite** — сборка и dev-сервер
- **Rick and Morty API** — публичное REST API (`rickandmortyapi.com`)
- **LocalStorage** — хранение состояния авторизации

## 📁 Структура проекта

```
Task_01/
├── public/                      # Статические файлы
├── src/
│   ├── api/                      # HTTP-запросы к Rick and Morty API
│   │   └── index.js
│   ├── data/                      # Локальные JSON-данные (запасные)
│   ├── components/                # Переиспользуемые компоненты
│   │   ├── AuthStatus.jsx         # Статус авторизации
│   │   ├── ErrorBoundary.jsx      # Отлов ошибок в контенте
│   │   └── PrivateRoute.jsx       # Защита маршрутов
│   ├── context/                   # React контексты
│   │   └── AuthProvider.jsx       # Провайдер авторизации
│   ├── loaders/                   # Загрузчики данных (детальные страницы)
│   │   ├── HeroLoader.js
│   │   ├── LocationLoader.js
│   │   └── EpisodeLoader.js
│   ├── pages/                     # Компоненты страниц (ленивая загрузка)
│   │   ├── Heroes/
│   │   │   ├── Heroes.jsx         # Список персонажей + infinite scroll
│   │   │   └── HeroPage.jsx       # Детальная страница героя
│   │   ├── Locations/
│   │   │   ├── Locations.jsx      # Список локаций + infinite scroll
│   │   │   └── LocationPage.jsx   # Детальная страница локации
│   │   ├── Episodes/
│   │   │   ├── Episodes.jsx       # Список эпизодов + infinite scroll
│   │   │   └── EpisodePage.jsx    # Детальная страница эпизода
│   │   ├── Home.jsx               # Главная с навигацией
│   │   ├── Login.jsx              # Страница авторизации
│   │   └── NotFound.jsx           # Страница 404 / error fallback
│   ├── App.jsx                    # Корневой layout
│   ├── router.jsx                 # Конфигурация маршрутов (ленивые импорты)
│   ├── main.jsx                   # Точка входа
│   └── index.css                  # Глобальные стили
├── index.html
├── vite.config.js
└── README.md
```

## 🧭 Навигация и роутинг

### Публичные маршруты

| Маршрут  | Компонент | Описание             |
| -------- | --------- | -------------------- |
| `/login` | `Login`   | Страница авторизации |

### Приватные маршруты (доступны только после авторизации)

| Маршрут          | Компонент      | Описание                   |
| ---------------- | -------------- | -------------------------- |
| `/`              | `Home`         | Главная страница           |
| `/heroes`        | `Heroes`       | Список персонажей          |
| `/heroes/:id`    | `HeroPage`     | Детальная страница героя   |
| `/locations`     | `Locations`    | Список локаций             |
| `/locations/:id` | `LocationPage` | Детальная страница локации |
| `/episodes`      | `Episodes`     | Список эпизодов            |
| `/episodes/:id`  | `EpisodePage`  | Детальная страница эпизода |
| `*`              | `NotFound`     | Страница 404               |

## 🔐 Система авторизации

### Особенности реализации

- **AuthProvider** — контекст для управления состоянием авторизации
- **PrivateRoute** — компонент-обёртка для защиты маршрутов
- **LocalStorage** — сохранение сессии после перезагрузки страницы
- **Редирект** — автоматическое перенаправление на запрошенную страницу после входа

### Как это работает

1. Неавторизованный пользователь пытается перейти на любую страницу (кроме `/login`)
2. `PrivateRoute` проверяет наличие пользователя в контексте
3. Если пользователь не авторизован — редирект на `/login` с сохранением текущего пути
4. После успешного входа — редирект обратно на запрошенную страницу

## ⚙️ Особенности реализации

### 1. Ленивая загрузка страниц (Lazy Loading)

Каждая страница загружается асинхронно через `React.lazy()`. Это позволяет разбить бандл приложения на отдельные чанки, которые загружаются только при переходе на соответствующий маршрут.

```js
const Heroes = lazy(() =>
	import("./pages/Heroes/Heroes").then((m) => ({ default: m.Heroes })),
);
const HeroPage = lazy(() =>
	import("./pages/Heroes/HeroPage").then((m) => ({ default: m.HeroPage })),
);
```

### 2. Suspense на трёх уровнях

`<Suspense>` размещён на каждом уровне вложенности, чтобы обеспечить плавную загрузку:

- **App.jsx** — загрузка корневого макета (`Home`)
- **Home.jsx** — загрузка страниц-списков (`Heroes`, `Locations`, `Episodes`)
- **Каждая страница-список** — загрузка детальной страницы (`HeroPage`, `LocationPage`, `EpisodePage`)

```jsx
// App.jsx
<Suspense fallback={<Spinner />}>
  <Outlet />
</Suspense>

// Home.jsx
<ErrorBoundary>
  <Suspense fallback={<p>Загрузка страницы...</p>}>
    <Outlet />
  </Suspense>
</ErrorBoundary>
```

### 3. Error Boundary

Классовый компонент `ErrorBoundary` оборачивает только контент внутри `<Outlet>` в `Home.jsx`. При возникновении ошибки в любой странице-списке или детальной странице:

- Навигация (меню, ссылки) остаётся полностью рабочей
- Пользователь видит сообщение об ошибке и кнопку «Попробовать снова»
- Кнопка сбрасывает состояние ошибки и позволяет перерендерить контент

```jsx
export class ErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { error: null };
	}

	static getDerivedStateFromError(error) {
		return { error };
	}

	render() {
		if (this.state.error) {
			return (
				<div>
					<h2>Что-то пошло не так</h2>
					<p>{this.state.error.message}</p>
					<button onClick={() => this.setState({ error: null })}>
						Попробовать снова
					</button>
				</div>
			);
		}
		return this.props.children;
	}
}
```

### 4. Бесконечный скролл (Infinite Scroll)

Списки персонажей, локаций и эпизодов используют `IntersectionObserver` для подгрузки следующих страниц по мере скролла.

**Как это работает:**

1. При монтировании загружается первая страница (`?page=1`)
2. Внизу списка находится элемент-маяк (`sentinelRef`) высотой 1px
3. Когда маяк становится видимым в окне браузера, срабатывает `IntersectionObserver`
4. Загружается следующая страница, результаты добавляются к текущему списку
5. Когда `data.info.next === null` — пагинация завершена, маяк перестаёт срабатывать

```jsx
useEffect(() => {
	if (!sentinelRef.current) return;
	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting && hasMore && !loading) {
				setPage((prev) => prev + 1);
			}
		},
		{ threshold: 0.1 },
	);
	observer.observe(sentinelRef.current);
	return () => observer.disconnect();
}, [hasMore, loading]);
```

### 5. Работа с API

Все данные загружаются из публичного REST API **Rick and Morty** (`rickandmortyapi.com`):

| Эндпоинт                | Описание                           |
| ----------------------- | ---------------------------------- |
| `GET /character?page=N` | Список персонажей (20 на страницу) |
| `GET /character/:id`    | Детальная информация о персонаже   |
| `GET /location?page=N`  | Список локаций                     |
| `GET /location/:id`     | Детальная информация о локации     |
| `GET /episode?page=N`   | Список эпизодов                    |
| `GET /episode/:id`      | Детальная информация об эпизоде    |

Страницы списков используют **клиентскую пагинацию** (fetch с параметром `page`), детальные страницы загружаются через **route loader** React Router с предзагрузкой данных до рендера компонента.

### 6. Loaders для детальных страниц

Детальные страницы используют `loader` из React Router для предзагрузки данных перед рендером компонента:

```js
export const heroLoader = async ({ params }) => {
	return getCharacter(params.heroId);
};
```

### 7. Кастомный `ExtendedLink`

Обёртка над `NavLink`, подсвечивающая активные ссылки красным цветом.

## 🎯 Демонстрируемые концепции

✅ **React.lazy + Suspense** — code-splitting и ленивая загрузка
✅ **Error Boundary** — отлов ошибок без потери навигации
✅ **Intersection Observer** — бесконечный скролл
✅ **NavLink** — для навигации с активным состоянием
✅ **Outlet** — для рендера вложенных маршрутов
✅ **useLoaderData** — для получения данных из route loaders
✅ **loader** — для предзагрузки данных в route
✅ **Navigate** — для программного редиректа
✅ **Вложенные маршруты** — для группировки страниц
✅ **Приватные маршруты** — защита контента от неавторизованных пользователей
✅ **Обработка 404** — маршрут для несуществующих страниц

## 📦 Зависимости

```json
{
	"dependencies": {
		"react": "^19.2.4",
		"react-dom": "^19.2.4",
		"react-router": "^7.13.1"
	},
	"devDependencies": {
		"@vitejs/plugin-react": "^6.0.1",
		"vite": "^8.0.1",
		"eslint": "^9.39.4",
		"globals": "^17.4.0",
		"@eslint/js": "^9.39.4",
		"eslint-plugin-react-hooks": "^7.0.1",
		"eslint-plugin-react-refresh": "^0.5.2"
	}
}
```

## 📄 Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации, безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ.
