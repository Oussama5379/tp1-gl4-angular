import { Injectable } from '@angular/core';
import { DISCOUNT_TIERS } from '../model/ttc.config';

@Injectable({
  providedIn: 'root',
})
export class TtcService {
  /**
   * Retourne le taux de remise associé à une quantité
   *
   * @param quantity: number
   * @returns number entre 0 et 1
   */
  getDiscountRate(quantity: number): number {
    return DISCOUNT_TIERS.find((tier) => quantity >= tier.minQuantity)?.rate ?? 0;
  }

  /**
   * Retourne le montant de la TVA
   *
   * @param priceHT: number
   * @param tva: number en pourcentage (ex: 18)
   * @returns number
   */
  getTvaAmount(priceHT: number, tva: number): number {
    return (priceHT * tva) / 100;
  }
}
