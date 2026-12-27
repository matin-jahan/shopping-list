/*
 * SHOPPING LIST APP
 * This file controls the products, categories, lists, and page updates.
 * The CSS file is kept separate so the design can be changed without
 * changing the application logic.
 */

let data = loadData();
let searchText = '';

// Return the currently selected shopping list.
function getCurrentList() {
    for (let i = 0; i < data.lists.length; i++) {
        if (data.lists[i].id === data.listId) {
            return data.lists[i];
        }
    }

    return data.lists[0];
}

// Return the categories that should currently be visible.
function getVisibleCategories() {
    const categories = getCurrentList().categories;

    if (!data.filter) {
        return categories;
    }

    return categories.filter(function (category) {
        return category.id === data.filter;
    });
}

// Find a product and return its list, category, and product object.
function findProduct(productId) {
    for (let listIndex = 0; listIndex < data.lists.length; listIndex++) {
        const shoppingList = data.lists[listIndex];

        for (let categoryIndex = 0; categoryIndex < shoppingList.categories.length; categoryIndex++) {
            const category = shoppingList.categories[categoryIndex];

            for (let productIndex = 0; productIndex < category.products.length; productIndex++) {
                const product = category.products[productIndex];

                if (product.id === productId) {
                    return {
                        list: shoppingList,
                        category: category,
                        product: product
                    };
                }
            }
        }
    }

    return null;
}

// Save data and redraw the page.
function saveAndRender() {
    const saved = saveData(data);

    if (!saved) {
        showToast('Storage is full: change not saved');
    }

    renderPage();
}

// Set the page theme.
function updateTheme() {
    let theme = data.theme;

    if (theme === 'auto') {
        const darkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        theme = darkMode ? 'dark' : 'light';
    }

    document.documentElement.dataset.theme = theme;
}

// Update the title and remaining-items badge.
function renderHeader() {
    const currentList = getCurrentList();
    let title = currentList.name;

    for (let i = 0; i < currentList.categories.length; i++) {
        if (currentList.categories[i].id === data.filter) {
            title = currentList.categories[i].name;
            break;
        }
    }

    $('#title').textContent = title;

    let remaining = 0;
    const categories = getVisibleCategories();

    for (let i = 0; i < categories.length; i++) {
        const products = categories[i].products;

        for (let j = 0; j < products.length; j++) {
            if (!products[j].done) {
                remaining++;
            }
        }
    }

    let itemWord = 'items';
    if (remaining === 1) {
        itemWord = 'item';
    }

    $('.badge').innerHTML = ICON.bell + remaining + ' ' + itemWord + ' remaining';
}

// Create the HTML for one product card.
// Create the HTML for one product card.
function createProductHTML(product) {
    let imageHTML = '';

    if (product.img) {
        if (product.img.indexOf('data:image/') === 0) {
            imageHTML = '<div class="pic"><img src="' + escapeHTML(product.img) + '" alt=""></div>';
        } else {
            imageHTML = '<div class="pic">' + escapeHTML(product.img) + '</div>';
        }
    }

    let quantityHTML = '';

    if (product.qty) {
        quantityHTML = '<div class="qty">' + escapeHTML(product.qty) + '</div>';
    }

    let priceHTML = '';

    if (
        product.price !== undefined &&
        product.price !== null &&
        product.price !== '' &&
        Number.isFinite(Number(product.price))
    ) {
        const formattedPrice = Number(product.price).toLocaleString('en-US', {
            maximumFractionDigits: 2
        });

        priceHTML = '<div class="price">Price: ' + formattedPrice + '</div>';
    }

    const completedClass = product.done ? ' done' : '';
    const checked = product.done ? 'true' : 'false';

    return `
        <article class="card${completedClass}" data-id="${escapeHTML(product.id)}">
            ${imageHTML}

            <div class="info">
                <div class="name">${escapeHTML(product.name)}</div>
                ${quantityHTML}
                ${priceHTML}
            </div>

            <button class="more" data-a="edit" data-id="${escapeHTML(product.id)}" aria-label="Edit ${escapeHTML(product.name)}">•••</button>

            <button class="check" role="checkbox" aria-checked="${checked}" aria-label="${escapeHTML(product.name)} bought" data-a="toggle" data-id="${escapeHTML(product.id)}">
                ${ICON.check}
            </button>
        </article>
    `;
}

// Create the HTML for one category and its products.
function createCategoryHTML(category) {
    let productsHTML = '';
    let visibleProductCount = 0;

    for (let i = 0; i < category.products.length; i++) {
        const product = category.products[i];
        const name = product.name.toLowerCase();

        if (name.indexOf(searchText) !== -1) {
            productsHTML += createProductHTML(product);
            visibleProductCount++;
        }
    }

    if (searchText && visibleProductCount === 0) {
        return '';
    }

    if (visibleProductCount === 0) {
        productsHTML = '<p class="empty">Nothing here yet. Tap + to add an item.</p>';
    }

    return `
        <h2>
            ${escapeHTML(category.icon)} ${escapeHTML(category.name)}
            <span></span>
            <button class="more" data-a="editCat" data-id="${escapeHTML(category.id)}" aria-label="Edit ${escapeHTML(category.name)}">•••</button>
        </h2>
        ${productsHTML}
    `;
}

// Draw all visible categories and products.
function renderProducts() {
    const categories = getVisibleCategories();
    let pageHTML = '';

    for (let i = 0; i < categories.length; i++) {
        pageHTML += createCategoryHTML(categories[i]);
    }

    if (!pageHTML) {
        if (searchText) {
            pageHTML = '<p class="empty">No items match your search.</p>';
        } else {
            pageHTML = '<p class="empty">This list is empty. Add a category with the blue button.</p>';
        }
    }

    $('#sheet').innerHTML = pageHTML;
}

// Draw the complete page.
function renderPage() {
    updateTheme();
    renderHeader();
    renderProducts();
}

// Open or close the shopping list dropdown.
function showListMenu(shouldOpen) {
    const menu = $('#menu');
    const button = $('.chev');

    menu.hidden = !shouldOpen;
    button.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');

    if (!shouldOpen) {
        return;
    }

    let menuHTML = '';
    const allClass = data.filter ? '' : 'on';
    menuHTML += '<button data-a="filter" data-id="" class="' + allClass + '">All</button>';

    const currentList = getCurrentList();

    for (let i = 0; i < currentList.categories.length; i++) {
        const category = currentList.categories[i];
        const selectedClass = data.filter === category.id ? 'on' : '';

        menuHTML += '<button data-a="filter" data-id="' + escapeHTML(category.id) + '" class="' + selectedClass + '">';
        menuHTML += escapeHTML(category.name);
        menuHTML += '</button>';
    }

    menuHTML += '<hr>';

    for (let i = 0; i < data.lists.length; i++) {
        const shoppingList = data.lists[i];
        const selectedClass = shoppingList.id === currentList.id ? 'on' : '';

        menuHTML += '<button data-a="list" data-id="' + escapeHTML(shoppingList.id) + '" class="' + selectedClass + '">';
        menuHTML += 'List: ' + escapeHTML(shoppingList.name);
        menuHTML += '</button>';
    }

    menuHTML += '<button data-a="newList">+ New list</button>';
    menuHTML += '<button data-a="search">Search items</button>';

    menu.innerHTML = menuHTML;
}

// Build the list/category options for the product form.
function getCategoryOptions() {
    const options = [];

    for (let i = 0; i < data.lists.length; i++) {
        const shoppingList = data.lists[i];

        for (let j = 0; j < shoppingList.categories.length; j++) {
            const category = shoppingList.categories[j];
            options.push([
                category.id,
                shoppingList.name + ' › ' + category.name
            ]);
        }
    }

    options.push(['', 'New category below']);
    return options;
}

// Add a new product or edit an existing product.
// Add a new product or edit an existing product.
function openProductForm(productId) {
    const existing = productId ? findProduct(productId) : null;
    const currentList = getCurrentList();
    const firstCategory = currentList.categories[0];

    const selectedCategory = existing
        ? existing.category.id
        : (data.filter || (firstCategory ? firstCategory.id : ''));

    const fields = [
        ['name', 'Product name', existing ? existing.product.name : ''],
        ['qty', 'Quantity or weight', existing ? existing.product.qty : ''],
        ['price', 'Price (optional)', existing ? existing.product.price : '', 'number'],
        ['file', 'Image (optional)', '', 'file'],
        ['cat', 'List and category', selectedCategory, 'select', getCategoryOptions()],
        ['newCat', 'Or new category in this list']
    ];

    const buttonText = existing ? 'Save changes' : 'Add Product';

    const extraButtons = [];

    if (existing) {
        extraButtons.push([
            'Remove image',
            function () {
                existing.product.img = '';
                saveAndRender();
            }
        ]);

        extraButtons.push([
            'Delete product',
            function () {
                existing.category.products = existing.category.products.filter(function (product) {
                    return product.id !== existing.product.id;
                });

                saveAndRender();
            },
            'bad'
        ]);
    }

    openModal(
        existing ? 'Edit product' : 'Add product',
        fields,
        buttonText,
        async function (values) {
            const uploadedImage = await readImage(values.file);

            let targetCategory = null;

            for (let i = 0; i < data.lists.length; i++) {
                for (let j = 0; j < data.lists[i].categories.length; j++) {
                    if (data.lists[i].categories[j].id === values.cat) {
                        targetCategory = data.lists[i].categories[j];
                    }
                }
            }

            if (values.newCat.trim() || !targetCategory) {
                targetCategory = createCategory(
                    values.newCat.trim() || 'Other',
                    '',
                    []
                );

                getCurrentList().categories.push(targetCategory);
            }

            let product;

            if (existing) {
                product = existing.product;
            } else {
                product = {
                    id: createId(),
                    done: false,
                    created: Date.now(),
                    img: ''
                };
            }

            product.name = values.name.trim();
            product.qty = values.qty.trim();

            const priceValue = values.price.trim();

            product.price = priceValue === ''
                ? ''
                : Number(priceValue);

            if (uploadedImage) {
                product.img = uploadedImage;
            }

            if (!existing || existing.category !== targetCategory) {
                if (existing) {
                    existing.category.products =
                        existing.category.products.filter(function (item) {
                            return item.id !== product.id;
                        });
                }

                targetCategory.products.push(product);
            }

            saveAndRender();

            showToast(existing ? 'Changes saved' : 'Product added');
        },
        extraButtons
    );
}

// Create a new shopping list.
function createNewList() {
    openModal('New shopping list', [
        ['name', 'List name']
    ], 'Create list', function (values) {
        const newList = {
            id: createId(),
            name: values.name.trim(),
            categories: []
        };

        data.lists.push(newList);
        data.listId = newList.id;
        data.filter = null;

        saveAndRender();
    });
}

// Create a new shopping list or a new category.
function createNewItem() {
    const fields = [
        ['type', 'What to create', 'cat', 'select', [
            ['cat', 'Category in ' + getCurrentList().name],
            ['list', 'Shopping list']
        ]],
        ['name', 'Name'],
        ['icon', 'Icon (category only, optional)']
    ];

    openModal('Create', fields, 'Create', function (values) {
        const name = values.name.trim();

        if (values.type === 'list') {
            const newList = {
                id: createId(),
                name: name,
                categories: []
            };

            data.lists.push(newList);
            data.listId = newList.id;
        } else {
            getCurrentList().categories.push(createCategory(name, values.icon, []));
        }

        data.filter = null;
        saveAndRender();
        showToast('Created');
    });
}

// Edit or delete a category.
function editCategory(categoryId) {
    const currentList = getCurrentList();
    let category = null;

    for (let i = 0; i < currentList.categories.length; i++) {
        if (currentList.categories[i].id === categoryId) {
            category = currentList.categories[i];
            break;
        }
    }

    if (!category) {
        return;
    }

    const fields = [
        ['name', 'Category name', category.name],
        ['icon', 'Icon (optional emoji)', category.icon]
    ];

    const buttons = [[
        'Delete category and its items',
        function () {
            openModal('Delete ' + category.name + '?', [], 'Delete', function () {
                currentList.categories = currentList.categories.filter(function (item) {
                    return item.id !== category.id;
                });

                data.filter = null;
                saveAndRender();
            });
        },
        'bad'
    ]];

    openModal('Edit category', fields, 'Save changes', function (values) {
        category.name = values.name.trim();
        category.icon = values.icon;
        saveAndRender();
    }, buttons);
}

// Open the settings dialog.
function openSettings() {
    const fields = [
        ['theme', 'Theme', data.theme, 'select', [
            ['light', 'Light'],
            ['dark', 'Dark'],
            ['auto', 'Match device']
        ]]
    ];

    const buttons = [[
        'Reset all data',
        function () {
            openModal('Reset all data?', [], 'Reset', function () {
                data = createDefaultData();
                searchText = '';
                $('#search').hidden = true;
                $('#search').value = '';
                saveAndRender();
            });
        },
        'bad'
    ]];

    openModal('Settings', fields, 'Save changes', function (values) {
        data.theme = values.theme;
        saveAndRender();
        showToast('Settings saved');
    }, buttons);
}

// Handle clicks on buttons that use the data-a attribute.
function handleAction(actionName, id) {
    switch (actionName) {
        case 'toggle': {
            const result = findProduct(id);

            if (!result) return;

            result.product.done = !result.product.done;
            saveAndRender();

            const button = document.querySelector('.check[data-id="' + id + '"]');

            if (button) {
                button.closest('.card').classList.add('pop');
                button.focus({ preventScroll: true });
            }
            break;
        }

        case 'menu':
            showListMenu($('#menu').hidden);
            break;

        case 'filter':
            data.filter = id || null;
            showListMenu(false);
            saveAndRender();
            break;

        case 'list':
            data.listId = id;
            data.filter = null;
            showListMenu(false);
            saveAndRender();
            break;

        case 'newList':
            showListMenu(false);
            createNewList();
            break;

        case 'search':
            showListMenu(false);
            $('#search').hidden = false;
            $('#search').focus();
            break;

        case 'product':
            openProductForm();
            break;

        case 'edit':
            openProductForm(id);
            break;

        case 'create':
            createNewItem();
            break;

        case 'editCat':
            editCategory(id);
            break;

        case 'invite':
            openModal('Invite someone', [['name', 'Their name']], 'Add person', function (values) {
                data.people.push(values.name.trim());
                saveAndRender();
                showToast('Added on this device only');
            });
            break;

        case 'settings':
            openSettings();
            break;
    }
}

// Add icons to the buttons already present in the HTML.
function addButtonIcons() {
    const buttons = document.querySelectorAll('[data-a]');

    for (let i = 0; i < buttons.length; i++) {
        const actionName = buttons[i].dataset.a;

        if (ICON[actionName]) {
            buttons[i].innerHTML = ICON[actionName];
        }
    }
}

// Use one click listener for the whole page.
function setupClickEvents() {
    document.addEventListener('click', function (event) {
        const button = event.target.closest('[data-a]');

        if (button) {
            handleAction(button.dataset.a, button.dataset.id);
            return;
        }

        if (!event.target.closest('#menu')) {
            showListMenu(false);
        }
    });
}

// Close the dropdown and clear search when Escape is pressed.
function setupKeyboardEvents() {
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            showListMenu(false);
            $('#search').hidden = true;
            $('#search').value = '';
            searchText = '';
            renderPage();
        }
    });
}

// Update the product list while the user types in search.
function setupSearch() {
    $('#search').addEventListener('input', function (event) {
        searchText = event.target.value.trim().toLowerCase();
        renderProducts();
    });
}

// Update the page if the device's dark mode changes.
function setupThemeEvents() {
    const colorPreference = window.matchMedia('(prefers-color-scheme: dark)');

    if (colorPreference.addEventListener) {
        colorPreference.addEventListener('change', function () {
            if (data.theme === 'auto') {
                renderPage();
            }
        });
    }
}

// Start the application.
function startApp() {
    addButtonIcons();
    setupClickEvents();
    setupKeyboardEvents();
    setupSearch();
    setupThemeEvents();
    renderPage();
}

startApp();
