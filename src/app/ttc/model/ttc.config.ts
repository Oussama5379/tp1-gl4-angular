/**
 * Valeurs par défaut du calculateur TTC
 */
export const TTC_DEFAULTS = {
  quantity: 1,
  unitPrice: 0,
  tva: 18,
} as const;

/**
 * Une tranche de remise : à partir de minQuantity pièces on applique rate
 */
export interface DiscountTier {
  minQuantity: number;
  rate: number;
}

/**
 * Tranches triées de la plus grande à la plus petite quantité
 * 10 à 15 pièces : 20%, plus de 15 pièces : 30%
 */
export const DISCOUNT_TIERS: readonly DiscountTier[] = [
  { minQuantity: 16, rate: 0.3 },
  { minQuantity: 10, rate: 0.2 },
];
