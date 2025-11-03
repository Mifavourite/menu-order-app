# Menu Order App

## Overview
The Menu Order App is a React application that allows users to browse a menu, add items to their cart, and manage their orders. The app features a dark mode for improved user experience and accessibility.

## Features
- **Menu List**: Displays a list of menu items fetched from a data source.
- **Dark Mode**: Users can toggle between light and dark themes.
- **Order Management**: Users can add items to their cart and view their order summary.
- **Filtering Options**: Users can filter menu items by categories or dietary preferences.

## Project Structure
```
menu-order-app
├── src
│   ├── index.tsx
│   ├── App.tsx
│   ├── components
│   │   ├── Menu
│   │   │   ├── MenuList.tsx
│   │   │   ├── MenuItem.tsx
│   │   │   └── MenuFilters.tsx
│   │   ├── Order
│   │   │   ├── Cart.tsx
│   │   │   └── OrderSummary.tsx
│   │   ├── UI
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── Button.tsx
│   │   └── Layout
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── contexts
│   │   ├── ThemeContext.tsx
│   │   └── OrderContext.tsx
│   ├── hooks
│   │   └── useLocalStorage.ts
│   ├── pages
│   │   └── Home.tsx
│   ├── styles
│   │   ├── globals.css
│   │   └── theme.css
│   ├── types
│   │   └── index.ts
│   ├── utils
│   │   └── formatPrice.ts
│   └── data
│       └── menu.ts
├── public
│   └── index.html
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd menu-order-app
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage
1. Start the development server:
   ```
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.