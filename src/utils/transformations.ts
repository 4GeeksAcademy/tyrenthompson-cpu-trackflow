import type {
  Carrier,
  Product,
  ProductCategory,
  Shipment,
  ShipmentStatus
} from "../types/models";

// Round numbers to two decimal places
const roundMoney = (value: number): number => {
  return Math.round(
    (value + Number.EPSILON) * 100
  ) / 100;
};

// Calculate shipping cost
export function calculateShippingCost(
  shipment: Shipment,
  product: Product,
  carrier: Carrier
): number {

  const subtotal =
    carrier.baseRateUSD +
    product.weightKg *
      carrier.ratePerKgUSD *
      shipment.quantity +
    shipment.destination.distanceKm *
      carrier.ratePerKmUSD;

  const multiplier =
    shipment.priority === "Express"
      ? 1.3
      : shipment.priority === "Same-day"
      ? 1.6
      : 1;

  return roundMoney(subtotal * multiplier);
}

// Score carrier suitability
export function scoreCarrierForShipment(
  carrier: Carrier,
  shipment: Shipment,
  product: Product
): number {

  const countryScore =
    carrier.operatesIn.includes(
      shipment.destination.country
    )
      ? 20
      : 0;

  const weightScore =
    product.weightKg * shipment.quantity <=
    carrier.maxWeightKg
      ? 20
      : 0;

  const priorityScore =
    carrier.acceptsPriority.includes(
      shipment.priority
    )
      ? 15
      : 0;

  const fragileScore =
    !product.isFragile || carrier.handlesFragile
      ? 15
      : 0;

  const reliabilityScore =
    carrier.onTimeRate * 0.3;

  return roundMoney(
    countryScore +
    weightScore +
    priorityScore +
    fragileScore +
    reliabilityScore
  );
}

// Select the best carrier
export function selectBestCarrier(
  carriers: Carrier[],
  shipment: Shipment,
  product: Product
): {
  carrier: Carrier;
  score: number;
  cost: number;
} | null {

  const options = carriers
    .map(carrier => ({
      carrier,
      score: scoreCarrierForShipment(
        carrier,
        shipment,
        product
      ),
      cost: calculateShippingCost(
        shipment,
        product,
        carrier
      )
    }))
    .filter(option => option.score >= 50)
    .sort((a, b) =>
      a.cost - b.cost || b.score - a.score
    );

  return options[0] ?? null;
}

// Count products by category
export function countProductsByCategory(
  products: Product[]
): Record<ProductCategory, number> {

  const counts: Record<ProductCategory, number> = {
    Fashion: 0,
    Electronics: 0,
    Cosmetics: 0,
    Home: 0,
    Other: 0
  };

  return products.reduce((acc, product) => {
    return {
      ...acc,
      [product.category]:
        acc[product.category] + 1
    };
  }, counts);
}

// Calculate total inventory value
export function calculateTotalInventoryValue(
  products: Product[]
): number {

  const total = products.reduce(
    (sum, product) =>
      sum +
      product.stockQuantity *
        product.unitCostUSD,
    0
  );

  return roundMoney(total);
}

// Calculate average shipment distance
export function calculateAverageShipmentDistance(
  shipments: Shipment[]
): number {

  if (shipments.length === 0) {
    return 0;
  }

  const totalDistance = shipments.reduce(
    (sum, shipment) =>
      sum + shipment.destination.distanceKm,
    0
  );

  return roundMoney(
    totalDistance / shipments.length
  );
}

// Group shipments by status
export function groupShipmentsByStatus(
  shipments: Shipment[]
): Record<ShipmentStatus, Shipment[]> {

  const groups: Record<
    ShipmentStatus,
    Shipment[]
  > = {
    Pending: [],
    Assigned: [],
    "In transit": [],
    Delivered: [],
    Failed: []
  };

  for (const shipment of shipments) {
    groups[shipment.status].push(shipment);
  }

  return groups;
}

// Find most frequently used carriers
export function findTopCarriers(
  shipments: Shipment[],
  topN: number
): Array<{
  carrier: string;
  count: number;
}> {

  const counts = shipments.reduce<
    Record<string, number>
  >((acc, shipment) => {

    if (shipment.carrier !== null) {
      acc[shipment.carrier] =
        (acc[shipment.carrier] ?? 0) + 1;
    }

    return acc;

  }, {});

  return Object.entries(counts)
    .map(([carrier, count]) => ({
      carrier,
      count
    }))
    .sort(
      (a, b) =>
        b.count - a.count ||
        a.carrier.localeCompare(b.carrier)
    )
    .slice(
      0,
      Math.max(0, Math.floor(topN))
    );
}