const searchButton = document.querySelector('[data-search-button]');
const searchInput = document.querySelector('[data-search-input]');
const API_KEY = 'at_NNxPLVViLE5KvOSESgzN25mPrJ4Bb';

const ipAddress = document.querySelector('[data-ip-adress]');
const searchLocation = document.querySelector('[data-location]');
const timezone = document.querySelector('[data-timezone]');
const isp = document.querySelector('[data-isp]');

let map = null; // Будем хранить ссылку на карту
let marker = null; // Будем хранить ссылку на маркер

const customMarker = L.icon({
    iconUrl: '../images/icon-location.svg', // Замените на путь к вашему SVG
    iconSize: [46, 56], // Размер иконки
    iconAnchor: [23, 56], // Точка привязки (центр внизу)
    popupAnchor: [0, -56]
})

// Инициализация карты при загрузке
function initMap(coordinates = [51.505, -0.09]) { // Лондон по умолчанию
    if (map) {
        map.remove(); // Удаляем старую карту если есть
    }

    map = L.map('map').setView(coordinates, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Добавляем маркер
    marker = L.marker(coordinates, {
        icon: customMarker,
        title: 'Your location', // Текст при наведении
        alt: 'Location marker', // Альтернативный текст
        riseOnHover: true
    }).addTo(map);
}

// Получение данных по IP
function getCountry(ip = '') {
    // Используем более полный endpoint для получения координат
    const API_URL = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}&ipAddress=${ip}`;

    return fetch(API_URL)
        .then(res => {
            if (!res.ok) {
                throw new Error('Ошибка запроса');
            }
            return res.json();
        })
        .catch(error => {
            console.error('Ошибка:', error);
            alert('Не удалось получить данные. Проверьте IP адрес.');
        });
}

// Обновление информации и карты
function updateLocation(data) {
    if (!data) return;

    // Обновляем данные на странице
    ipAddress.textContent = data.ip || 'Не указан';
    searchLocation.textContent = `${data.location.city}, ${data.location.region}, ${data.location.country}`;
    timezone.textContent = `UTC ${data.location.timezone}`;
    isp.textContent = data.isp || 'Не указан';

    // Обновляем карту
    const coordinates = [data.location.lat, data.location.lng];

    if (map) {
        map.setView(coordinates, 13);

        // Обновляем или создаем маркер
        if (marker) {
            marker.setLatLng(coordinates);
        } else {
            marker = L.marker(coordinates, {
                icon: customMarker,
                title: data.location.city,
                alt: `Location: ${data.location.city}`,
                riseOnHover: true
            }).addTo(map);
        }
    } else {
        initMap(coordinates);
    }
}

// Обработчик кнопки поиска
searchButton.addEventListener('click', () => {
    const ip = searchInput.value.trim();

    if (!ip) {
        alert('Введите IP адрес');
        return;
    }

    getCountry(ip).then(data => {
        if (data) {
            updateLocation(data);
        }
    });
});

// Поиск при нажатии Enter
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click();
    }
});


// Инициализируем карту и получаем данные при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initMap(); // Инициализируем карту с координатами по умолчанию
});