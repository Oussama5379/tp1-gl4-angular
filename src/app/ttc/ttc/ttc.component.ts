import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, PercentPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TtcService } from '../services/ttc.service';
import { TTC_DEFAULTS } from '../model/ttc.config';

@Component({
  selector: 'app-ttc',
  templateUrl: './ttc.component.html',
  styleUrls: ['./ttc.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, CurrencyPipe, PercentPipe],
})
export class TtcComponent {
  private ttcService = inject(TtcService);

  /* Les valeurs saisies par l'utilisateur */
  quantity = signal<number>(TTC_DEFAULTS.quantity);
  unitPrice = signal<number>(TTC_DEFAULTS.unitPrice);
  tva = signal<number>(TTC_DEFAULTS.tva);

  /* Les valeurs dérivées, recalculées uniquement quand leurs dépendances changent */
  priceHT = computed(() => this.quantity() * this.unitPrice());
  discountRate = computed(() => this.ttcService.getDiscountRate(this.quantity()));
  discountAmount = computed(() => this.priceHT() * this.discountRate());
  discountedPriceHT = computed(() => this.priceHT() - this.discountAmount());
  tvaAmount = computed(() =>
    this.ttcService.getTvaAmount(this.discountedPriceHT(), this.tva())
  );
  priceTTC = computed(() => this.discountedPriceHT() + this.tvaAmount());
}
