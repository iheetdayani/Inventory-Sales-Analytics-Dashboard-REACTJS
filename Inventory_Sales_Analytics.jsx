
import products from "../data/products";
import { useState } from "react";

function Inventory_Sales_Analytics() {
  const [search, setSearch] = useState("");
  const [low, setLow] = useState(false);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  // Search and sorting
  const filteredProducts = [...products]
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      low
        ? a.sellingPrice - b.sellingPrice
        : b.sellingPrice - a.sellingPrice
    );

  // Analytics calculations
  const totalInventoryValue = products.reduce(
    (total, product) =>
      total + product.purchasePrice * product.stock,
    0
  );

  const salesRevenue = products.reduce(
    (total, product) =>
      total + product.sellingPrice * product.sold,
    0
  );

  const totalProfit = products.reduce(
    (total, product) =>
      total + (product.sellingPrice - product.purchasePrice) * product.sold,
    0
  );
  const totalUnitsSold = products.reduce((total, product) => {
    return total + product.sold;
  }, 0);
  const averageRating = products.reduce((total, product) => {
    return total + product.rating
  }, 0) / products.length;
  const bestSellingProduct = products.reduce((best, product) => {
    return product.sold > best.sold ? best : product
  }, products[0]);
  const analytics = [
    {
      title: "Total Products",
      value: products.length,
      icon: "📦",
      color: "primary",
    },
    {
      title: "Inventory Value",
      value: formatCurrency(totalInventoryValue),
      icon: "🏭",
      color: "info",
    },
    {
      title: "Sales Revenue",
      value: formatCurrency(salesRevenue),
      icon: "📈",
      color: "success",
    },
    {
      title: "Total Profit",
      value: formatCurrency(totalProfit),
      icon: "💰",
      color: "warning",
    },
    {
      title: "Total Units Sold",
      value: totalUnitsSold,
      icon: "🛒",
      color: "primary",
    },
    {
      title: "Average Rating",
      value: averageRating.toFixed(2) + " / 5",
      icon: "⭐",
      color: "warning",
    },
    {
      title: "Best Selling Product",
      value: bestSellingProduct.name,
      icon: "🏆",
      color: "success",
    },
  ];

  return (
    <div className="bg-light min-vh-100">

      {/* Header */}
      <nav className="navbar bg-white shadow-sm px-4 py-3">
        <span className="navbar-brand fw-bold fs-4 text-primary">
          📊 InventoryPro
        </span>
        <span className="text-secondary fw-semibold">
          Sales Analytics Dashboard
        </span>
      </nav>

      <div className="container-fluid px-4 py-4">

        {/* Dashboard heading */}
        <div className="mb-4">
          <h2 className="fw-bold">Dashboard Overview</h2>
          <p className="text-secondary">
            Monitor your inventory, sales and business performance.
          </p>
        </div>

        {/* Analytics cards */}
        <div className="row g-4 mb-5">
          {analytics.map((item) => (
            <div className="col-12 col-sm-6 col-xl-3" key={item.title}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="text-secondary mb-2">
                        {item.title}
                      </p>
                      <h4 className="fw-bold mb-0">
                        {item.value}
                      </h4>
                    </div>
                    <div className={`bg-${item.color} bg-opacity-10 rounded-3 p-3 fs-3`}>
                      {item.icon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Product section */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h3 className="fw-bold mb-1">Product Inventory</h3>
            <p className="text-secondary mb-0">
              Manage and monitor your products.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <input
              type="search"
              className="form-control"
              style={{ minWidth: "220px" }}
              placeholder="Search product or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className={`btn ${low ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setLow(true)}
            >
              Price ↑
            </button>

            <button
              className={`btn ${!low ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setLow(false)}
            >
              Price ↓
            </button>
          </div>
        </div>

        {/* Product Cards */}
        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="col-12 col-md-6 col-xl-4" key={product.id}>
                <div className="card border-0 shadow-sm rounded-4 h-100">

                  <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <h5 className="fw-bold mb-2">{product.name}</h5>
                        <span className="badge bg-primary-subtle text-primary rounded-pill">
                          {product.category}
                        </span>
                      </div>

                      <span className="badge bg-warning-subtle text-dark fs-6">
                        ⭐ {product.rating}
                      </span>
                    </div>

                    <hr />

                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-secondary">Purchase Price</span>
                      <strong>{formatCurrency(product.purchasePrice)}</strong>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-secondary">Selling Price</span>
                      <strong className="text-success">
                        {formatCurrency(product.sellingPrice)}
                      </strong>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-secondary">Available Stock</span>
                      <strong>{product.stock} units</strong>
                    </div>

                    <div className="d-flex justify-content-between">
                      <span className="text-secondary">Units Sold</span>
                      <strong>{product.sold} units</strong>
                    </div>

                  </div>

                  <div className="card-footer bg-white border-0 px-4 pb-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-secondary">
                        Product ID: #{product.id}
                      </small>

                      <span className="text-success fw-semibold">
                        Profit: {formatCurrency(
                          (product.sellingPrice - product.purchasePrice) * product.sold
                        )}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h5 className="text-secondary">No products found.</h5>
              <p>Try another product name or category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Inventory_Sales_Analytics;
