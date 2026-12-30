import type {
  Carrier,
  Product,
  Shipment,
  ValidationResult
} from "../types/models";

const result = (
  errors: string[]
): ValidationResult => ({
  valid: errors.length === 0,
  errors
});

// Validate product
export function validateProduct(
  product: Product
): ValidationResult {

  const errors: string[] = [];

  if (!product.sku.trim()) {
    errors.push("SKU is required");
  }

  if (
    !Number.isFinite(product.weightKg) ||
    product.weightKg <= 0 ||
    product.weightKg > 100
  ) {
    errors.push(
      "Weight must be > 0 and <= 100 kg"
    );
  }

  for (
    const key of [
      "lengthCm",
      "widthCm",
      "heightCm"
    ] as const
  ) {

    const dimension = product.dimensions[key];

    if (
      !Number.isFinite(dimension) ||
      dimension <= 0 ||
      dimension > 200
    ) {
      errors.push(
        `${key} must be > 0 and <= 200 cm`
      );
    }
  }

  if (
    !Number.isInteger(product.stockQuantity) ||
    product.stockQuantity < 0
  ) {
    errors.push(
      "Stock quantity must be a nonnegative integer"
    );
  }

  if (
    !Number.isInteger(product.minStockThreshold) ||
    product.minStockThreshold < 0
  ) {
    errors.push(
      "Minimum stock threshold must be a nonnegative integer"
    );
  }

  if (
    !Number.isFinite(product.unitCostUSD) ||
    product.unitCostUSD <= 0
  ) {
    errors.push(
      "Unit cost must be positive"
    );
  }

  return result(errors);
}

// Validate shipment
export function validateShipment(
  shipment: Shipment
): ValidationResult {

  const errors: string[] = [];

  if (
    !Number.isInteger(shipment.quantity) ||
    shipment.quantity <= 0
  ) {
    errors.push(
      "Quantity must be a positive integer"
    );
  }

  if (
    !Number.isFinite(shipment.declaredValueUSD) ||
    shipment.declaredValueUSD <= 0
  ) {
    errors.push(
      "Declared value must be positive"
    );
  }

  if (
    !Number.isFinite(
      shipment.destination.distanceKm
    ) ||
    shipment.destination.distanceKm < 0
  ) {
    errors.push(
      "Distance must be nonnegative"
    );
  }

  return result(errors);
}

// Validate carrier
export function validateCarrier(
  carrier: Carrier
): ValidationResult {

  const errors: string[] = [];

  for (
    const key of [
      "baseRateUSD",
      "ratePerKgUSD",
      "ratePerKmUSD"
    ] as const
  ) {

    if (
      !Number.isFinite(carrier[key]) ||
      carrier[key] < 0
    ) {
      errors.push(
        `${key} must be nonnegative`
      );
    }
  }

  if (
    !Number.isFinite(carrier.avgDeliveryDays) ||
    carrier.avgDeliveryDays <= 0
  ) {
    errors.push(
      "Average delivery days must be positive"
    );
  }

  if (
    !Number.isFinite(carrier.onTimeRate) ||
    carrier.onTimeRate < 0 ||
    carrier.onTimeRate > 100
  ) {
    errors.push(
      "On-time rate must be between 0 and 100"
    );
  }

  if (
    !Number.isFinite(carrier.maxWeightKg) ||
    carrier.maxWeightKg <= 0
  ) {
    errors.push(
      "Maximum weight must be positive"
    );
  }

  if (!carrier.operatesIn.length) {
    errors.push(
      "At least one operating country is required"
    );
  }

  return result(errors);
}