# Rick and Morty Universe — React Router приложение с авторизацией

Интерактивное веб-приложение по вселенной Рика и Морти с системой авторизации, демонстрирующее продвинутые возможности React Router v6.

## 📖 О проекте

Приложение позволяет исследовать вселенную Рика и Морти по трём категориям: персонажи, локации и эпизоды. Все страницы с данными защищены — доступ к ним возможен только после авторизации. Проект создан для демонстрации работы с React Router (навигация, loaders, вложенные маршруты, индикация загрузки, приватные маршруты, контекст авторизации).

## 🚀 Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ваш-юзернейм/rick-and-morty-router.git

# Перейти в папку проекта
cd rick-and-morty-router

# Установить зависимости
npm install

# Запустить проект (Vite)
npm run dev
```

## 🧩 Используемые технологии

- **React** — библиотека для построения интерфейсов
- **React Router v6** — навигация и маршрутизация
- **Vite** — сборка и dev-сервер
- **LocalStorage** — хранение состояния авторизации

## 📁 Структура проекта

```
Task_01/
├── public/                      # Статические файлы
├── src/
│   ├── api/                      # API запросы
│   ├── data/                      # Локальные JSON-данные
│   │   ├── characters.json
│   │   ├── episode.json
│   │   └── location.json
│   ├── components/                # Переиспользуемые компоненты
│   │   ├── AuthStatus.jsx         # Статус авторизации
│   │   └── PrivateRoute.jsx       # Защита маршрутов
│   ├── context/                   # React контексты
│   │   └── AuthProvider.jsx       # Провайдер авторизации
│   ├── loaders/                   # Загрузчики данных
│   │   ├── HeroesLoader.js
│   │   ├── HeroLoader.js
│   │   ├── LocationsLoader.js
│   │   ├── LocationLoader.js
│   │   ├── EpisodesLoader.js
│   │   └── EpisodeLoader.js
│   ├── pages/                     # Компоненты страниц
│   │   ├── Heroes.jsx
│   │   ├── HeroPage.jsx
│   │   ├── Locations.jsx
│   │   ├── LocationPage.jsx
│   │   ├── Episodes.jsx
│   │   ├── EpisodePage.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx                     # Главный компонент с навигацией
│   ├── router.jsx                   # Конфигурация маршрутов
│   ├── main.jsx                      # Точка входа
│   └── index.css                      # Глобальные стили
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

```jsx
// Пример работы PrivateRoute
export const PrivateRoute = ({ children }) => {
	const auth = useAuth();
	const location = useLocation();

	if (!auth || auth.user === null) {
		return (
			<Navigate to="/login" state={{ from: location.pathname }} replace />
		);
	}

	return children;
};
```

### Компонент Login

```jsx
export const Login = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const auth = useAuth();

	const from = location.state?.from || "/";

	const handleSubmit = (event) => {
		event.preventDefault();
		const formData = new FormData(event.currentTarget);
		const username = formData.get("username");

		auth.signin(username, () => {
			navigate(from, { replace: true });
		});
	};

	return (
		<form onSubmit={handleSubmit}>
			<label>
				Username: <input type="text" name="username" />
			</label>
			<button type="submit">Login</button>
		</form>
	);
};
```

### Компонент AuthStatus

Отображает статус авторизации и кнопки входа/выхода:

- Для неавторизованных пользователей: "You are not logged in" + кнопка "Login"
- Для авторизованных: "Welcome user {username}" + кнопка "Sign out"

## ⚙️ Особенности реализации

### 1. Кастомный `ExtendedLink`

Обёртка над `NavLink`, которая подсвечивает активные ссылки красным цветом:

```jsx
const ExtendedLink = ({ to, children }) => (
	<NavLink
		style={({ isActive }) => (isActive ? { color: "red" } : {})}
		to={to}
	>
		{children}
	</NavLink>
);
```

### 2. Индикатор загрузки при смене разделов

Приложение показывает глобальный спиннер только при переключении между разделами (heroes → locations → episodes), но не внутри одного раздела (например, при переходе к конкретному герою).

```jsx
const isChangingSection = () => {
	if (navigation.state !== "loading" || !navigation.location) return false;

	const currentPath = location.pathname;
	const nextPath = navigation.location.pathname;

	const currentRoot = "/" + currentPath.split("/")[1];
	const nextRoot = "/" + nextPath.split("/")[1];

	return currentRoot !== nextRoot;
};
```

### 3. Loaders для данных

Каждая страница использует собственный loader для предзагрузки данных перед рендером. Данные загружаются из локальных JSON-файлов с искусственной задержкой (1 секунда).

### 4. Вложенные маршруты

Детальные страницы вложены в родительские маршруты, что позволяет сохранять общую структуру навигации и использовать `Outlet` для рендера дочерних компонентов.

## 🎯 Демонстрируемые концепции React Router

✅ **`NavLink`** — для навигации с активным состоянием
✅ **`Outlet`** — для рендера вложенных маршрутов
✅ **`useNavigation`** — для отслеживания состояния загрузки
✅ **`useLocation`** — для получения текущего пути и state
✅ **`loader`** — для предзагрузки данных
✅ **`Navigate`** — для программного редиректа
✅ **Вложенные маршруты** — для группировки страниц
✅ **Приватные маршруты** — защита контента от неавторизованных пользователей
✅ **Обработка 404** — маршрут для несуществующих страниц

## 💡 Примеры использования

### Конфигурация маршрутов с защитой

```jsx
export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: (
					<PrivateRoute>
						<Home />
					</PrivateRoute>
				),
			},
			{
				path: "login",
				element: <Login />,
			},
			{
				element: (
					<PrivateRoute>
						<Home />
					</PrivateRoute>
				),
				children: [
					{
						path: "heroes",
						element: <Heroes />,
						loader: heroesLoader,
						children: [
							{
								path: ":heroId",
								element: <HeroPage />,
								loader: heroLoader,
							},
						],
					},
					// ... другие маршруты
				],
			},
		],
	},
]);
```

### Использование AuthProvider

```jsx
// main.jsx
createRoot(document.getElementById("root")).render(
	<AuthProvider>
		<RouterProvider router={router} />
	</AuthProvider>,
);
```

## 📦 Зависимости

```json
{
	"dependencies": {
		"react": "^18.2.0",
		"react-dom": "^18.2.0",
		"react-router": "^6.20.0",
		"react-router-dom": "^6.20.0"
	},
	"devDependencies": {
		"@vitejs/plugin-react": "^4.0.0",
		"vite": "^4.0.0"
	}
}
```

## 📄 Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации, безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ.
