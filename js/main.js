document.addEventListener('DOMContentLoaded', () => {

    // Данные о животных
    const pets = [
        {
            id: 'bublik',
            name: 'Бублик',
            category: 'Собака',
            age: '2 года',
            gender: 'Мальчик',
            image: 'images/соб1.jpg',
            description: 'Добрый, активный и дружелюбный пёс. Любит прогулки и игры.',
            status: 'Ищет дом',
            statusClass: 'status-home'
        },
        {
            id: 'luna',
            name: 'Луна',
            category: 'Кошка',
            age: '1 год',
            gender: 'Девочка',
            image: 'images/кош1.jpg',
            description: 'Ласковая и спокойная кошка. Любит уют и внимание.',
            status: 'Ищет дом',
            statusClass: 'status-home'
        },
        {
            id: 'tyson',
            name: 'Тайсон',
            category: 'Собака',
            age: '4 года',
            gender: 'Мальчик',
            image: 'images/соб2.jpg',
            description: 'Спокойный и умный пёс, который хорошо ладит с людьми.',
            status: 'На передержке',
            statusClass: 'status-foster'
        },
        {
            id: 'musya',
            name: 'Муся',
            category: 'Кошка',
            age: '3 года',
            gender: 'Девочка',
            image: 'images/кош2.jpg',
            description: 'Нежная и общительная кошка, любит проводить время рядом с человеком.',
            status: 'Ищет дом',
            statusClass: 'status-home'
        },
        
        {
            id: 'bim',
            name: 'bim',
            category: 'Собака',
            age: '3 года',
            gender: 'Мальчик',
            image: 'images/соб4.jpg',
            description: 'Весёлый и ласковый пёс, обожает детей и игры на свежем воздухе.',
            status: 'Ищет дом',
            statusClass: 'status-home'
        },
        {
            id: 'rex',
            name: 'Рекс',
            category: 'Собака',
            age: '5 лет',
            gender: 'Мальчик',
            image: 'images/соб3.jpg',
            description: 'Верный и преданный друг. Уже обрёл свою любящую семью.',
            status: 'Нашёл дом',
            statusClass: 'status-adopted'
        },
        {
            id: 'barsik',
            name: 'Барсик',
            category: 'Кот',
            age: '2 года',
            gender: 'Мальчик',
            image: 'images/кош3.jpg',
            description: 'Любознательный и игривый кот. Любит исследовать новые места.',
            status: 'На передержке',
            statusClass: 'status-foster'
        },
        {
            id: 'timosha',
            name: 'Тимоша',
            category: 'Кот',
            age: '2 года',
            gender: 'Мальчик',
            image: 'images/кош4.jpg',
            description: 'Спокойный и ласковый кот, любит лежать на коленях.',
            status: 'Ищет дом',
            statusClass: 'status-home'
        },
    ];

    // Получение избранного из localStorage
    const getFavorites = () => {
        try {
            const favorites = JSON.parse(localStorage.getItem('favoritePets'));
            return Array.isArray(favorites) ? favorites : [];
        } catch {
            return [];
        }
    };

    // Сохранение избранного
    const saveFavorites = (favorites) => {
        localStorage.setItem('favoritePets', JSON.stringify(favorites));
    };

    // Обновление счётчика и сердечек
    const updateFavoritesDisplay = () => {
        const favorites = getFavorites();

        document.querySelectorAll('[data-favorites-count]').forEach((counter) => {
            counter.textContent = favorites.length;
        });

        document.querySelectorAll('[data-favorite-toggle]').forEach((button) => {
            const isFavorite = favorites.includes(button.dataset.favoriteToggle);

            button.textContent = isFavorite ? '♥ В избранном' : '♡ В избранное';
            button.classList.toggle('btn-danger', isFavorite);
            button.classList.toggle('btn-outline-danger', !isFavorite);
        });
    };

    // Добавление кнопок избранного в карточки каталога
    document.querySelectorAll('#petsCatalog [data-category]').forEach((card) => {
        const nameElement = card.querySelector('h3');
        const content = card.querySelector('.p-4');

        if (!nameElement || !content) return;

        const pet = pets.find((item) => item.name === nameElement.textContent.trim());

        if (!pet || content.querySelector('[data-favorite-toggle]')) return;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-sm btn-outline-danger mb-3';
        button.dataset.favoriteToggle = pet.id;

        content.insertBefore(button, content.firstChild);
    });

    // Отображение страницы избранного
    const renderFavoritesPage = () => {
        const list = document.getElementById('favoritesList');
        const emptyMessage = document.getElementById('favoritesEmpty');
        const count = document.getElementById('favoritesCount');

        if (!list) return;

        const favorites = getFavorites();
        const selectedPets = pets.filter((pet) => favorites.includes(pet.id));

        list.innerHTML = '';

        if (count) {
            count.textContent = selectedPets.length;
        }

        if (emptyMessage) {
            emptyMessage.classList.toggle('d-none', selectedPets.length > 0);
        }

        selectedPets.forEach((pet) => {
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';

            card.innerHTML = `
                <article class="pet-card h-100">
                    <img src="${pet.image}" alt="${pet.category} ${pet.name}">
                    <div class="p-4">
                        <button type="button"
                                class="btn btn-sm btn-danger mb-3"
                                data-favorite-toggle="${pet.id}">
                            ♥ В избранном
                        </button>
                        <span class="status ${pet.statusClass}">${pet.status}</span>
                        <h3 class="h4 mt-3">${pet.name}</h3>
                        <p class="pet-description">${pet.category} · ${pet.age} · ${pet.gender}</p>
                        <p>${pet.description}</p>
                        <a href="product.html?animal=${pet.id}"
                           class="btn btn-primary w-100">
                            Подробнее
                        </a>
                    </div>
                </article>
            `;

            list.appendChild(card);
        });

        updateFavoritesDisplay();
    };

    // Обработка нажатий на сердечки
    document.addEventListener('click', (event) => {
        const button = event.target.closest('[data-favorite-toggle]');

        if (!button) return;

        const petId = button.dataset.favoriteToggle;
        let favorites = getFavorites();

        if (favorites.includes(petId)) {
            favorites = favorites.filter((id) => id !== petId);
        } else {
            favorites.push(petId);
        }

        saveFavorites(favorites);
        updateFavoritesDisplay();
        renderFavoritesPage();
    });

    // Поделиться животным — копирование публичной ссылки
    document.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-share-pet]');

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        const pet = pets.find((item) => item.id === button.dataset.sharePet);

        if (!pet) return;

        const shareUrl =
            `https://mohtajilop.github.io/HelpAnimal-Paw-of-help-/product.html?animal=${encodeURIComponent(pet.id)}`;

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(shareUrl);
                alert(`Ссылка на ${pet.name} скопирована!`);
            } else {
                window.prompt('Скопируйте ссылку на животное:', shareUrl);
            }
        } catch (error) {
            window.prompt('Скопируйте ссылку на животное:', shareUrl);
        }
    });

    // Поиск и фильтрация животных
    const filterButtons = document.querySelectorAll('[data-filter]');
    const petCards = document.querySelectorAll('#petsCatalog [data-category]');
    const searchInput = document.getElementById('petSearch');
    const ageFilter = document.getElementById('ageFilter');
    const searchResults = document.getElementById('searchResults');

    let selectedCategory = 'all';

    const filterPets = () => {
        const searchText = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const selectedAge = ageFilter ? ageFilter.value : 'all';

        let visibleCount = 0;

        petCards.forEach((card) => {
            const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const category = card.dataset.category;
            const age = card.dataset.age;

            const matchesName = name.includes(searchText);
            const matchesCategory =
                selectedCategory === 'all' || category === selectedCategory;
            const matchesAge =
                selectedAge === 'all' || age === selectedAge;

            const isVisible = matchesName && matchesCategory && matchesAge;

            card.classList.toggle('d-none', !isVisible);

            if (isVisible) {
                visibleCount++;
            }
        });

        if (searchResults) {
            searchResults.textContent =
                `Найдено животных: ${visibleCount}`;
        }
    };

    // Переключение категорий
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            selectedCategory = button.dataset.filter;

            filterButtons.forEach((item) => {
                item.classList.remove('btn-primary');
                item.classList.add('btn-outline-primary');
            });

            button.classList.remove('btn-outline-primary');
            button.classList.add('btn-primary');

            filterPets();
        });
    });

    // Поиск по имени
    if (searchInput) {
        searchInput.addEventListener('input', filterPets);
    }

    // Фильтр по возрасту
    if (ageFilter) {
        ageFilter.addEventListener('change', filterPets);
    }

    // Первоначальное отображение результатов
    filterPets();

    // Быстрый выбор типа помощи
    document.querySelectorAll('[data-quick-help]').forEach((button) => {
        button.addEventListener('click', () => {
            const helpType = document.getElementById('help-type');

            if (helpType) {
                helpType.value = button.dataset.quickHelp;
            }
        });
    });

    // Демонстрационная обработка форм
    document.querySelectorAll('.js-demo-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const status = form.querySelector('[data-form-status]');

            if (status) {
                status.textContent =
                    'Спасибо! Заявка заполнена. В демонстрационной версии она не отправляется на сервер.';
                status.classList.remove('d-none');
            }
        });

        form.addEventListener('reset', () => {
            const status = form.querySelector('[data-form-status]');

            if (status) {
                status.classList.add('d-none');
            }
        });
    });

    // Минимальная дата в формах — сегодняшний день
    const dateInputs = document.querySelectorAll('input[type="date"]');

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];

    dateInputs.forEach((input) => {
        input.min = localDate;
    });

    // Передача выбранного животного в форму заявки
    const params = new URLSearchParams(window.location.search);
    const animalSelect = document.getElementById('animal');

    if (animalSelect && params.has('animal')) {
        animalSelect.value = params.get('animal');
    }

    // Первоначальное обновление избранного
    updateFavoritesDisplay();
    renderFavoritesPage();

});


// Кнопка возврата наверх
document.addEventListener('DOMContentLoaded', () => {
    const button = document.createElement('button');

    button.className = 'back-to-top';
    button.type = 'button';
    button.textContent = '↑';
    button.setAttribute('aria-label', 'Вернуться наверх');
    button.title = 'Наверх';

    document.body.appendChild(button);

    // Показываем кнопку после прокрутки
    window.addEventListener('scroll', () => {
        button.classList.toggle('is-visible', window.scrollY > 300);
    }, { passive: true });

    // Возвращаемся к началу страницы
    button.addEventListener('click', () => {
        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? 'auto' : 'smooth'
        });
    });
});


/* =================================
   ТЁМНАЯ ТЕМА
================================= */

document.addEventListener('DOMContentLoaded', () => {
    const themeButtons = document.querySelectorAll('[data-theme-toggle]');
    const savedTheme = localStorage.getItem('lapapomoshi-theme') || 'light';

    const applyTheme = (theme) => {
        document.body.dataset.theme = theme;
        themeButtons.forEach((button) => {
            button.textContent = theme === 'dark' ? '☀️' : '🌙';
            button.setAttribute(
                'aria-label',
                theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'
            );
            button.title = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
        });
    };

    applyTheme(savedTheme);

    themeButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('lapapomoshi-theme', nextTheme);
            applyTheme(nextTheme);
        });
    });
});

/* =================================
   ДЕМОНСТРАЦИОННЫЙ ЛИЧНЫЙ КАБИНЕТ
================================= */

document.addEventListener('DOMContentLoaded', () => {
    const accountForm = document.getElementById('accountForm');
    if (!accountForm) return;

    const nameField = document.getElementById('accountName');
    const emailField = document.getElementById('accountEmail');
    const passwordField = document.getElementById('accountPassword');
    const title = document.getElementById('accountTitle');
    const submit = document.getElementById('accountSubmit');
    const switchButton = document.getElementById('accountSwitch');
    const message = document.getElementById('accountMessage');
    const accountPanel = document.getElementById('accountPanel');
    const authPanel = document.getElementById('authPanel');
    const accountNameView = document.getElementById('accountNameView');
    const accountEmailView = document.getElementById('accountEmailView');
    const logoutButton = document.getElementById('accountLogout');
    let isRegister = false;

    const showMessage = (text) => {
        message.textContent = text;
        message.classList.add('show');
    };

    const getAccount = () => {
        try {
            return JSON.parse(localStorage.getItem('lapapomoshi-account') || 'null');
        } catch {
            return null;
        }
    };

    const showAccount = (account) => {
        authPanel.classList.add('d-none');
        accountPanel.classList.remove('d-none');
        accountNameView.textContent = account.name;
        accountEmailView.textContent = account.email;
    };

    const updateMode = () => {
        title.textContent = isRegister ? 'Регистрация' : 'Вход в личный кабинет';
        submit.textContent = isRegister ? 'Создать аккаунт' : 'Войти';
        nameField.parentElement.classList.toggle('d-none', !isRegister);
        nameField.required = isRegister;
        switchButton.textContent = isRegister
            ? 'Уже есть аккаунт? Войти'
            : 'Нет аккаунта? Зарегистрироваться';
        message.classList.remove('show');
    };

    const hashPassword = async (password) => {
        if (!window.crypto || !crypto.subtle) {
            throw new Error('Для работы личного кабинета откройте сайт через HTTPS.');
        }
        const data = new TextEncoder().encode(password);
        const hash = await crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(hash))
            .map((byte) => byte.toString(16).padStart(2, '0')).join('');
    };

    const existingAccount = getAccount();
    if (existingAccount) showAccount(existingAccount);

    switchButton.addEventListener('click', () => {
        isRegister = !isRegister;
        accountForm.reset();
        updateMode();
    });

    accountForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!accountForm.reportValidity()) return;

        const email = emailField.value.trim().toLowerCase();
        const password = passwordField.value;
        let account = getAccount();

        try {
            const passwordHash = await hashPassword(password);

            if (isRegister) {
                if (account) {
                    showMessage('Аккаунт уже зарегистрирован в этом браузере. Войдите в него.');
                    return;
                }
                account = {
                    name: nameField.value.trim(),
                    email,
                    passwordHash
                };
                localStorage.setItem('lapapomoshi-account', JSON.stringify(account));
                showAccount(account);
            } else {
                if (!account || account.email !== email || account.passwordHash !== passwordHash) {
                    showMessage('Неверная почта или пароль. Проверьте данные.');
                    return;
                }
                showAccount(account);
            }
        } catch (error) {
            showMessage(error.message || 'Не удалось выполнить операцию.');
        }
    });

    logoutButton.addEventListener('click', () => {
        authPanel.classList.remove('d-none');
        accountPanel.classList.add('d-none');
        accountForm.reset();
        isRegister = false;
        updateMode();
        showMessage('Вы вышли из личного кабинета.');
    });

    updateMode();
});
