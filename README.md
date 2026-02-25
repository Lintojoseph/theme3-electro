# Electro E-Commerce Theme (React + Tailwind CSS)

This project is a pixel-perfect, fully responsive e-commerce front-end application built with React and Tailwind CSS. It perfectly recreates an intricate Electronics E-commerce template emphasizing modularity, component reusability, and modern styling.

## Technologies Used

- **React (`vite` + `react`)**: Uses functional components and hooks for building modular UI.
- **Tailwind CSS (v3.3.0)**: Utility-first framework to handle complex layout grids, flexboxes, and highly specific design requirements without arbitrary CSS files.
- **Lucide React**: Scalable icon set seamlessly integrated into the design.


```

## Component Reusability & Quality

- **ProductCard.jsx**: Fully dynamic. It receives a `product` object containing categories, pricing, old pricing, images, and maps it perfectly into the design grid. Used heavily across Featured, Deals, and Bestseller layouts.
- **Grids & Layout Containers**: Usage of `flex-col lg:flex-row` pattern creates robust responsiveness, degrading gracefully from desktop side-bars down to vertically-stacked mobile layouts.
- **Global Theme Constraints**: Colors like `electroYellow`, `electroDark`, and `electroBlue` are locked statically into the `tailwind.config.js` to prevent magic color strings and ensure pure UI consistency.

## How to Run Locally

You need Node.js installed on your operating system.

1. **Install Dependencies**
Run the following command in the project root folder `theme3`:
```bash
npm install
```

2. **Start Development Server**
Launch the Vite React environment.
```bash
npm run dev
```

3. **View on Browser**
Vite will output a local address (usually `http://localhost:5173`). Open the URL to interact with the frontend.

## Best Practices Adopted

- **Strict Separation of Concerns**: Each major visual segment (Header, Footer, Offer Cards) lives in its own dedicated component.
- **No Direct HTML Dumps**: Instead of moving raw static HTML, elements are correctly translated to modern JSX utilizing proper semantic HTML tags ( `<header>`, `<nav>`, `<footer>`, `<main>` ).
- **Consistent Typographical Scale**: Relying on Tailwind utilities to maintain the hierarchy requested from the UI (vibrant bolded headings against subtle text-gray helper text). 
