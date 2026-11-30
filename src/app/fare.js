import { stopById } from './data';

// Capped fare = a share of the gas for the distance the customer is in the car.
// It is cost-sharing, never profit (the LTFRB rule from the deck).
//
// PLACEHOLDERS: the deck leaves the fare formula open ("₱[__]").
// Change these three numbers once the team agrees on them.
export const FUEL_PRICE_PER_LITER = 62; // ₱ per liter, sample value
export const FARE_CAP = 60;             // ₱ maximum any customer pays per trip
export const MIN_FARE = 10;             // ₱ floor so very short hops still count

export function segmentKm(fromId, toId) {
  return Math.abs(stopById(toId).km - stopById(fromId).km);
}

// Everyone in the car splits the gas: the driver plus every customer.
// Shares add up to less than the gas cost (never a profit), apart from the
// MIN_FARE floor on very short hops.
export function fareFor(route, fromId, toId, customersInCar = 1) {
  const km = segmentKm(fromId, toId);
  const liters = km / route.kmPerLiter;
  const gasCost = liters * FUEL_PRICE_PER_LITER;
  const share = gasCost / (customersInCar + 1);
  const raw = Math.max(MIN_FARE, share);
  const fare = Math.min(FARE_CAP, Math.round(raw));
  return { km, liters, gasCost, share, fare, capped: raw > FARE_CAP };
}

export const peso = (n) => `₱${Math.round(n)}`;
