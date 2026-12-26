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
function createCategory(name, icon, startingProducts) {
    const products = [];

    for (let i = 0; i < startingProducts.length; i++) {
        const item = startingProducts[i];

        products.push({
            id: createId(),
            name: item[0],
            qty: item[1],
            img: item[2] || '',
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
function createDefaultData() {
    const categories = [
        createCategory('Dairy', '', [
            ['Cheese', '200g', '🧀'],
            ['Chicken', '', '🍗'],
            ['Milk', '1 L', '🥛'],
            ['Yogurt', '4 pcs', '🥣']
        ]),
        createCategory('Vegetables', '', [
            ['Tomatoes', '1 kg', '🍅'],
            ['Cucumbers', '500 g', '🥒'],
            ['Potatoes', '2 kg', '🥔'],
            ['Carrots', '500 g', '🥕']
        ]),
        createCategory('Fruits', '', [
            ['Apple', '3 pcs', '🍎'],
            ['Bananas', '6 pcs', '🍌'],
            ['Lemons', '2 pcs', '🍋'],
            ['Strawberries', '250 g', '🍓']
        ]),
        createCategory('Meat', '', [
            ['Beef mince', '500 g', '🥩'],
            ['Bacon', '200 g', '🥓']
        ]),
        createCategory('Bakery', '', [
            ['Bread', '1 loaf', '🍞'],
            ['Croissants', '4 pcs', '🥐'],
            ['Bagels', '4 pcs', '🥯']
        ]),
        createCategory('Beverages', '', [
            ['Coffee', '250 g', '☕'],
            ['Orange juice', '1 L', '🧃'],
            ['Water', '6 bottles', '']
        ]),
        createCategory('Snacks', '', [
            ['Chips', '1 bag', '🍟'],
            ['Chocolate', '2 bars', '🍫']
        ]),
        createCategory('Household', '', [
            ['Paper towels', '2 rolls', '🧻'],
            ['Dish soap', '1 bottle', '🧴']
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
