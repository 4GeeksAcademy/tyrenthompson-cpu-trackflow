import type {
  Carrier,
  Product,
  ProductCategory,
  WarehouseLocation
} from "../types/models";

// Filter products by warehouse
export const filterProductsByWarehouse = (
  products: Product[],
  warehouse: WarehouseLocation
): Product[] => {
  return products.filter(
    product => product.warehouse === warehouse
  );
};

// Filter products by category
export const filterProductsByCategory = (
  products: Product[],
  category: ProductCategory
): Product[] => {
  return products.filter(
    product => product.category === category
  );
};

// Find products with low stock
export const filterLowStockProducts = (
  products: Product[]
): Product[] => {
  return products.filter(
    product =>
      product.stockQuantity <= product.minStockThreshold
  );
};

// Sort products by stock quantity
export const sortProductsByStock = (
  products: Product[],
  order: "asc" | "desc"
): Product[] => {
  return [...products].sort((a, b) => {
    return order === "asc"
      ? a.stockQuantity - b.stockQuantity
      : b.stockQuantity - a.stockQuantity;
  });
};

// Sort carriers by reliability
export const sortCarriersByReliability = (
  carriers: Carrier[],
  order: "asc" | "desc"
): Carrier[] => {
  return [...carriers].sort((a, b) => {
    return order === "asc"
      ? a.onTimeRate - b.onTimeRate
      : b.onTimeRate - a.onTimeRate;
  });
};