# 📊 Inventory & Sales Analytics Dashboard

A responsive Inventory & Sales Analytics Dashboard built using **React.js, JavaScript, and Bootstrap 5**. This project helps monitor product inventory, analyze sales performance, and calculate business metrics through dynamic data operations.

## 🚀 Features

- **Product Management View** – Display product details in responsive cards.
- **Live Search** – Search products by name or category.
- **Price Sorting** – Sort products from low to high and high to low selling prices.
- **Inventory Analytics** – Calculate total inventory value.
- **Sales Revenue** – Calculate revenue based on selling price and units sold.
- **Profit Analysis** – Calculate total profit across products.
- **Units Sold** – Track total quantity sold.
- **Average Rating** – Calculate average product ratings.
- **Best-Selling Product** – Identify the product with the highest sales quantity.
- **Responsive UI** – Clean dashboard layout using Bootstrap 5.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Business logic and calculations |
| Bootstrap 5 | Responsive UI design |
| HTML5 | Page structure |
| CSS3 | Styling |

## 📈 Dashboard Analytics

The dashboard calculates the following metrics dynamically:

| Metric | Calculation |
|---|---|
| Total Products | Total number of products |
| Inventory Value | Purchase Price × Available Stock |
| Sales Revenue | Selling Price × Units Sold |
| Total Profit | (Selling Price − Purchase Price) × Units Sold |
| Total Units Sold | Sum of all units sold |
| Average Rating | Sum of ratings ÷ Total products |
| Best-Selling Product | Product with the highest units sold |

## ⚙️ React Concepts Practised

- `useState()` – Manage search and sorting states.
- `map()` – Render dynamic product cards and analytics cards.
- `filter()` – Search products by name and category.
- `sort()` – Sort products by selling price.
- `reduce()` – Calculate inventory value, revenue, profit, units sold, average rating, and best-selling product.
- Conditional Rendering – Display a message when no products match the search.

## 📂 Project Structure

```text
src/
├── components/
│   └── Inventory_Sales_Analytics.jsx
├── data/
│   └── products.js
├── App.jsx
└── main.jsx
```

## 💻 Installation & Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd inventory-sales-analytics
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local URL** displayed in your terminal.

## 🎯 Project Objective

The main objective of this project was to strengthen practical React.js development skills by building a business-oriented dashboard with dynamic product data, inventory calculations, sales analytics, and interactive search and sorting functionality.

## 👨‍💻 Author

**Heet Dayani**

Aspiring MERN Stack Developer | React.js | JavaScript | MongoDB | Express.js | Node.js

---

⭐ If you find this project useful, consider giving it a star!

#ReactJS #JavaScript #Bootstrap #InventoryManagement #SalesAnalytics #MERNStack
