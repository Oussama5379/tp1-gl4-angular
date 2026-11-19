import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, maxLength, min, required } from '@angular/forms/signals';
import { TtcService } from '../ttc/services/ttc.service';
import { CurrencyPipe } from '@angular/common';


export interface ttc2Model {
  quantity: number;
  pht: number;
  tva: number;
}
@Component({
  selector: 'app-ttc2',
  standalone: true,
  imports: [FormField, CurrencyPipe],
  templateUrl: './ttc2.component.html',
  styleUrl: './ttc2.component.css'
})

export class Ttc2Component {
  private ttcService = inject(TtcService);
    ttc = signal(<ttc2Model>{
      quantity: 1,
      pht: 0,
      tva: 18
    })

    ttsForm = form(this.ttc, (path) => {
      min(path.pht, 0, { message: 'Le prix HT doit être positif' });
      min(path.quantity, 1, { message: 'La quantité doit être au moins 1' });
      min(path.tva, 0, { message: 'La TVA doit être positive' });
    });
    puttc = computed(() => this.ttsForm.pht().value() + this.ttsForm.tva().value());
    priceHT = computed(() => this.ttsForm.pht().value() * this.ttsForm.quantity().value());
    discount = computed(() => {
      const quantity = this.ttsForm.quantity().value();
      const rate = quantity > 15 ? 0.3 : quantity >= 10 ? 0.2 : 0;
      return this.puttc() * quantity * rate;
    });
    ptttc = computed(() => this.puttc() * this.ttsForm.quantity().value() - this.discount());
    
}
