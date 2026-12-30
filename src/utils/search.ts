import type {
  Product,
  Shipment
} from "../types/models";

// Linear search: Find product by SKU
export function findProductBySKU(
  products: Product[],
  sku: string
): Product | null {

  for (const product of products) {

    if (
      product.sku.toLowerCase() ===
      sku.toLowerCase()
    ) {
      return product;
    }

  }

  return null;
}

// Linear search: Find shipment by ID
export function findShipmentById(
  shipments: Shipment[],
  id: string
): Shipment | null {

  for (const shipment of shipments) {

    if (shipment.id === id) {
      return shipment;
    }

  }

  return null;
}

// Binary search: Find product by weight
export function binarySearchProductByWeight(
  sortedProducts: Product[],
  targetWeight: number
): number {

  let left = 0;
  let right = sortedProducts.length - 1;

  while (left <= right) {

    const middle = Math.floor(
      (left + right) / 2
    );

    const weight = sortedProducts[middle].weightKg;

    if (weight === targetWeight) {
      return middle;
    }

    if (weight < targetWeight) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }

  }

  return -1;
}