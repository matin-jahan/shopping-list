<div align="center">
  <h1>Shopping List</h1>
  <p>A clean, responsive shopping list for everyday purchases.</p>
  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111">
    <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white">
  </p>
  <p><a href="https://matin-jahan.github.io/shopping-list/">Live Demo</a></p>
</div>

---

## Overview

Shopping List is a lightweight front-end application for organizing everyday purchases. Products are grouped into categories, can be marked as purchased, and remain saved in the current browser after a refresh.

The project is intentionally built with plain HTML, CSS, and JavaScript. It has no framework, build step, package installation, or backend dependency.

## Features

- Create and switch between multiple shopping lists.
- Create, rename, and delete product categories.
- Add, edit, move, and delete products.
- Store a quantity, weight, or short product detail.
- Optionally attach an image to a product.
- Mark products as purchased and track remaining items.
- Search products by name.
- Filter the current list by category.
- Choose light, dark, or device-matched appearance.
- Reset the locally stored sample data.
- Save lists and preferences with `localStorage`.
- Responsive layout for mobile, tablet, and desktop screens.

## Preview

<!-- Add a screenshot here when a final project screenshot is available. -->

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic elements |
| CSS3 | Layout, responsive styling, themes, and transitions |
| Vanilla JavaScript (ES6+) | Application logic and interactions |
| Web Storage API | Saving application data in the browser |

## Project Structure

```text
shopping-list/
├── index.html
├── README.md
├── .gitattributes
├── .gitignore
├── css/
│   └── style.css
└── js/
    ├── app.js
    ├── storage.js
    └── ui.js
```

### JavaScript files

- `js/storage.js` creates the initial sample data and reads from or writes to `localStorage`.
- `js/ui.js` contains shared DOM, dialog, icon, notification, and image helpers.
- `js/app.js` handles lists, categories, products, filtering, search, settings, and page updates.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/matin-jahan/shopping-list.git
   ```

2. Open the project folder:

   ```bash
   cd shopping-list
   ```

3. Open `index.html` in a modern browser. You can also use a local static development server from Visual Studio Code.

No dependencies or build commands are required.

## Deploy with GitHub Pages

1. Open the repository's **Settings** tab.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.

The expected published URL is:

**https://matin-jahan.github.io/shopping-list/**

## Data and Privacy

Shopping lists and preferences are stored in the current browser using `localStorage`. There is no account system, backend, or cloud synchronization. Data is not automatically shared across browsers or devices. Clearing the browser's site data may remove saved lists.

Product images selected by the user are resized in the browser before being saved locally. Browser storage has a size limit, so very large or numerous images may prevent additional data from being saved.

## Browser Support

The app is intended for modern browsers that support the HTML dialog element, CSS features used by the interface, JavaScript, and `localStorage`. Inter is requested from Google Fonts; a system-font fallback is provided if the external font is unavailable.

## License

No open-source license has been added. Unless a license is included in this repository, the source code remains under its default copyright terms.

---

<div align="center">
  <sub>Built with HTML, CSS, and JavaScript.</sub>
</div>
