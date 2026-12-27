/*
 * UI HELPERS
 * Small functions used to update the interface and show dialogs.
 */

// Find an element on the page.
function $(selector) {
    return document.querySelector(selector);
}

// Safely place user-entered text inside HTML.
function escapeHTML(value) {
    const text = String(value === null || value === undefined ? '' : value);

    return text.replace(/[&<>"']/g, function (character) {
        const replacements = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return replacements[character];
    });
}

// Create an SVG icon.
function makeIcon(paths) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths + '</svg>';
}

const ICON = {
    settings: makeIcon('<path d="M12 2.5 20 7v10l-8 4.5L4 17V7z"/><circle cx="12" cy="12" r="3.2"/>'),
    invite: makeIcon('<circle cx="10" cy="7" r="4"/><path d="M3 21c0-8 11-8 13-3M19 14v6M16 17h6"/>'),
    menu: makeIcon('<path d="m6 9 6 6 6-6"/>'),
    product: makeIcon('<path d="M12 5v14M5 12h14"/>'),
    create: makeIcon('<path d="M3 6h6l2 2h10v11H3zM12 11v5M9.5 13.5h5"/>'),
    check: makeIcon('<path d="m5 12 5 5 9-10"/>'),
    bell: makeIcon('<path d="M6 16v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>')
};

let toastTimer = null;

// Show a short message at the top of the page.
function showToast(message) {
    const toast = $('#toast');

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
        toast.classList.remove('show');
    }, 1800);
}

/*
 * Open a dialog.
 * Each field is written as:
 * [fieldName, label, startingValue, inputType, options]
 */
function openModal(title, fields, confirmText, onSave, extraButtons) {
    const dialog = $('#dlg');
    const extras = extraButtons || [];

    let fieldsHTML = '';

    for (let i = 0; i < fields.length; i++) {
        const field = fields[i];
        const name = field[0];
        const label = field[1];
        const value = field[2] || '';
        const type = field[3] || 'text';
        const options = field[4] || [];

        let inputHTML = '';

        if (type === 'select') {
            let optionsHTML = '';

            for (let j = 0; j < options.length; j++) {
                const option = options[j];
                const selected = option[0] === value ? 'selected' : '';

                optionsHTML += '<option value="' + escapeHTML(option[0]) + '" ' + selected + '>';
                optionsHTML += escapeHTML(option[1]);
                optionsHTML += '</option>';
            }

            inputHTML = '<select name="' + name + '">' + optionsHTML + '</select>';
} else if (type === 'file') {
    inputHTML = '<input name="' + name + '" type="file" accept="image/*">';
} else if (type === 'number') {
    inputHTML = '<input name="' + name + '" type="number" min="0" step="any" inputmode="decimal" value="' + escapeHTML(value) + '">';
} else {
    inputHTML = '<input name="' + name + '" type="' + type + '" value="' + escapeHTML(value) + '" maxlength="50">';
}

        fieldsHTML += '<label>' + label + inputHTML + '</label>';
    }

    let extraHTML = '';

    for (let i = 0; i < extras.length; i++) {
        const extra = extras[i];
        const extraClass = extra[2] || '';

        extraHTML += '<button type="button" class="' + extraClass + '" data-extra="' + i + '">';
        extraHTML += escapeHTML(extra[0]);
        extraHTML += '</button>';
    }

    dialog.innerHTML = `
        <form>
            <h3>${escapeHTML(title)}</h3>
            ${fieldsHTML}
            <div class="row">${extraHTML}</div>
            <div class="row">
                <button type="button" data-cancel>Cancel</button>
                <button class="main">${escapeHTML(confirmText)}</button>
            </div>
        </form>
    `;

    const form = dialog.querySelector('form');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const values = {};
        const formData = new FormData(form);

        formData.forEach(function (value, key) {
            values[key] = value;
        });

        if (values.name !== undefined && !values.name.trim()) {
            showToast('Enter a name');
            return;
        }

        await onSave(values);
        dialog.close();
    });

    dialog.onclick = function (event) {
        const cancelButton = event.target.closest('[data-cancel]');

        if (cancelButton) {
            dialog.close();
            return;
        }

        const extraButton = event.target.closest('[data-extra]');

        if (extraButton) {
            const extraIndex = Number(extraButton.getAttribute('data-extra'));
            dialog.close();
            extras[extraIndex][1]();
        }
    };

    dialog.showModal();
}

// Read an uploaded image and resize it before saving it.
function readImage(file) {
    return new Promise(function (resolve) {
        if (!file || !file.size) {
            resolve('');
            return;
        }

        const image = new Image();
        const imageURL = URL.createObjectURL(file);

        image.onload = function () {
            const canvas = document.createElement('canvas');
            const maxSize = 160;
            const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

            canvas.width = image.width * scale;
            canvas.height = image.height * scale;

            const context = canvas.getContext('2d');
            context.drawImage(image, 0, 0, canvas.width, canvas.height);

            URL.revokeObjectURL(imageURL);
            resolve(canvas.toDataURL());
        };

        image.onerror = function () {
            URL.revokeObjectURL(imageURL);
            showToast('Could not read that image');
            resolve('');
        };

        image.src = imageURL;
    });
}
