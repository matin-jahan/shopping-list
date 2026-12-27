/*
 * STORAGE
 * This file handles the shopping list data and localStorage.
 * It does not create or change the page design.
 */

const STORAGE_KEY = 'shopping-v1';

// Create a simple unique ID for lists, categories, and products.
function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Create a category and its starting products.
// Create a category and its starting products.
function createCategory(name, icon, startingProducts) {
    const products = [];

    for (let i = 0; i < startingProducts.length; i++) {
        const item = startingProducts[i];

        products.push({
            id: createId(),
            name: item[0],
            qty: item[1],
            img: item[2] || '',
            price: item[3] || '',
            done: false,
            created: Date.now()
        });
    }

    return {
        id: createId(),
        name: name,
        icon: icon || '',
        products: products
    };
}

// Create the example list shown when the app is opened for the first time.
// Create the example list shown when the app is opened for the first time.
function createDefaultData() {
    const categories = [
        createCategory('Dairy', '', [
            ['Cheese', '200g', '🧀', 4.50],
            ['Chicken', '', '🍗', 8.90],
            ['Milk', '1 L', '🥛', 2.50],
            ['Yogurt', '4 pcs', '🥣', 3.20]
        ]),

        createCategory('Vegetables', '', [
            ['Tomatoes', '1 kg', '🍅', 2.80],
            ['Cucumbers', '500 g', '🥒', 1.50],
            ['Potatoes', '2 kg', '🥔', 3.90],
            ['Carrots', '500 g', '🥕', 1.20]
        ]),

        createCategory('Fruits', '', [
            ['Apple', '3 pcs', '🍎', 2.40],
            ['Bananas', '6 pcs', '🍌', 2.10],
            ['Lemons', '2 pcs', '🍋', 1.60],
            ['Strawberries', '250 g', '🍓', 3.80]
        ]),

        createCategory('Meat', '', [
            ['Beef mince', '500 g', '🥩', 7.50],
            ['Bacon', '200 g', '🥓', 4.90]
        ]),

        createCategory('Bakery', '', [
            ['Bread', '1 loaf', '🍞', 2.00],
            ['Croissants', '4 pcs', '🥐', 3.50],
            ['Bagels', '4 pcs', '🥯', 3.20]
        ]),

        createCategory('Beverages', '', [
            ['Coffee', '250 g', '☕', 6.90],
            ['Orange juice', '1 L', '🧃', 3.40],
            ['Water', '6 bottles', '', 2.50]
        ]),

        createCategory('Snacks', '', [
            ['Chips', '1 bag', '🍟', 2.20],
            ['Chocolate', '2 bars', '🍫', 3.00]
        ]),

        createCategory('Household', '', [
            ['Paper towels', '2 rolls', '🧻', 3.50],
            ['Dish soap', '1 bottle', '🧴', 2.80]
        ])
    ];

    return {
        listId: 'main',
        filter: null,

        profile: {
            name: 'Me',
            photo: ''
        },

        theme: 'light',
        people: ['Sam', 'Lena'],

        lists: [{
            id: 'main',
            name: 'Groceries',
            categories: categories
        }]
    };
}

// Read saved data. If there is no saved data, use the example list.
function loadData() {
    try {
        const savedText = localStorage.getItem(STORAGE_KEY);

        if (!savedText) {
            return createDefaultData();
        }

        const savedData = JSON.parse(savedText);
        // Add sample prices to existing default products
        // without changing prices that users have already entered.

        const defaultData = createDefaultData();
        const defaultPrices = {};

        defaultData.lists[0].categories.forEach(function (category) {
            category.products.forEach(function (product) {
                const key = category.name + '|' + product.name;
                defaultPrices[key] = product.price;
            });
        });

        if (Array.isArray(savedData.lists)) {
            savedData.lists.forEach(function (list) {
                list.categories.forEach(function (category) {
                    category.products.forEach(function (product) {
                        const key = category.name + '|' + product.name;

                        if (
                            (product.price === undefined || product.price === '') &&
                            defaultPrices[key] !== undefined
                        ) {
                            product.price = defaultPrices[key];
                        }
                    });
                });
            });

            saveData(savedData);
        }

        if (savedData && Array.isArray(savedData.lists) && savedData.lists.length > 0) {
            return savedData;
        }
    } catch (error) {
        console.warn('Saved shopping list could not be loaded.', error);
    }

    return createDefaultData();
}

// Save all shopping list data.
function saveData(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (error) {
        console.warn('Shopping list could not be saved.', error);
        return false;
    }
}
