# Frontend Mentor - IP Address Tracker Solution

Это решение для [задания "IP Address Tracker" на Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0). Задания от Frontend Mentor помогают улучшать навыки программирования, создавая реалистичные проекты.

## Содержание

- [Обзор](#обзор)
    - [Задача](#задача)
    - [Скриншот](#скриншот)
    - [Ссылки](#ссылки)
- [Процесс разработки](#процесс-разработки)
    - [Используемые технологии](#используемые-технологии)
    - [Чему я научилась](#чему-я-научилась)
    - [Планы по дальнейшему развитию](#планы-по-дальнейшему-развитию)
    - [Полезные ресурсы](#полезные-ресурсы)
- [Автор](#автор)
- [Благодарности](#благодарности)

## Обзор

### Задача

Пользователи должны иметь возможность:

- Просматривать оптимальный макет для каждой страницы в зависимости от размера экрана устройства
- Видеть hover-состояния для всех интерактивных элементов на странице
- Видеть свой собственный IP-адрес на карте при первоначальной загрузке страницы
- Искать любые IP-адреса или домены и видеть ключевую информацию и местоположение

### Скриншот

![Десктоп версия](screenshots/desktop-preview.png)
![Мобильная версия](screenshots/mobile-preview.png)

### Ссылки

- [Решение на Frontend Mentor](https://www.frontendmentor.io/solutions/ip-address-tracker-with-leafletjs-and-ipify-api-B1-zT7dN9T)
- [Живая версия](https://sofiaberezina.github.io/ip-adress-tracker/)

## Процесс разработки

### Используемые технологии

- Семантическая HTML5 разметка
- CSS custom properties (переменные)
- Flexbox для компоновки
- Mobile-first подход
- Ванильный JavaScript (ES6+)
- Leaflet.js для карт
- IPify API для геолокации
- SCSS для стилей

### Чему я научилась

Этот проект предоставил отличную возможность поработать с внешними API и библиотеками картографии:

**Работа с Leaflet.js для отображения карт:**
```javascript
// Инициализация карты
const map = L.map('map').setView([51.505, -0.09], 13);

// Добавление тайлов OpenStreetMap
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

// Добавление маркера на карту
const marker = L.marker([lat, lng]).addTo(map);
```

**Интеграция с IPify API:**
```javascript
// Получение информации по IP-адресу
async function fetchIPInfo(ipAddress = '') {
    const apiKey = 'ваш_api_ключ';
    const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${apiKey}&ipAddress=${ipAddress}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching IP info:', error);
    }
}
```

**Работа с async/await и обработкой ошибок:**
```javascript
// Асинхронная функция для получения и отображения данных
async function updateIPInfo(searchValue = '') {
    try {
        const data = await fetchIPInfo(searchValue);
        
        if (data) {
            updateUI(data);
            updateMap(data.location.lat, data.location.lng);
        }
    } catch (error) {
        showError('Не удалось получить информацию по данному IP-адресу');
    }
}
```

**Адаптивный дизайн с mobile-first подходом:**
```scss
.header {
  background-image: url("../images/pattern-bg-mobile.png");
  height: 40%;
  
  @media (min-width: 768px) {
    background-image: url("../images/pattern-bg-desktop.png");
    padding-bottom: 12rem;
  }
}

.main__location {
  position: absolute;
  top: 13rem;
  flex-direction: column;
  
  @media (min-width: 768px) {
    flex-direction: row;
    top: 15rem;
    max-width: 726px;
    
    & > div:not(:first-child) {
      padding-left: 1.5rem;
      border-left: 1px solid var(--gray-400);
    }
  }
}
```

**Работа с событиями и валидацией ввода:**
```javascript
// Обработка поиска
searchButton.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Валидация IP-адреса
function isValidIP(ip) {
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/;
    
    return ipRegex.test(ip) || domainRegex.test(ip) || ip === '';
}
```

**Использование CSS Grid для карточек информации:**
```scss
@media (min-width: 768px) {
  .main__location {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    padding: 2rem;
    
    & > div {
      padding: 0 1.5rem;
      
      &:not(:last-child) {
        border-right: 1px solid var(--gray-400);
      }
    }
  }
}
```

### Планы по дальнейшему развитию

1. **Добавить автоматическое определение местоположения** - использовать браузерный Geolocation API для отображения текущего местоположения пользователя
2. **Реализовать кэширование запросов** - сохранять результаты поиска в localStorage для уменьшения количества запросов к API
3. **Добавить анимации переходов** - плавные анимации при изменении маркера на карте
4. **Расширенная валидация** - более строгая проверка вводимых IP-адресов и доменов
5. **Добавить историю поиска** - сохранение последних поисковых запросов
6. **Поддержка разных карт** - возможность переключения между разными провайдерами карт (OpenStreetMap, Google Maps)
7. **Оптимизация для слабых соединений** - lazy loading карты, скелетоны загрузки

### Полезные ресурсы

- [Leaflet.js Documentation](https://leafletjs.com/reference.html) - Полная документация по Leaflet.js
- [IPify API Documentation](https://geo.ipify.org/docs) - Документация IP Geolocation API
- [OpenStreetMap](https://www.openstreetmap.org/) - Бесплатные картографические тайлы
- [MDN - Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) - Документация по браузерному Geolocation API
- [CSS-Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Подробное руководство по Flexbox
- [Frontend Mentor Community](https://www.frontendmentor.io/community) - Сообщество для обратной связи и обсуждения решений

## Автор

- Frontend Mentor - [@ваш-username](https://www.frontendmentor.io/profile/SofiaBerezina)

## Благодарности

Особая благодарность:

- Команде **IPify** за предоставление бесплатного API для геолокации
- Разработчикам **Leaflet.js** за создание отличной библиотеки для работы с картами
- **OpenStreetMap** сообществу за бесплатные картографические данные
- Сообществу **Frontend Mentor** за конструктивные отзывы и вдохновляющие решения

Этот проект был отличной практикой для работы с асинхронными запросами, интеграции сторонних API и создания интерактивных карт.