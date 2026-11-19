import { Component, linkedSignal, signal } from '@angular/core';
import { countries } from '../data/countries';

@Component({
  selector: 'app-country-currency-selector',
  imports: [],
  standalone: true,
  templateUrl: './country-currency-selector.component.html',
  styleUrl: './country-currency-selector.component.css',
})
export class CountryCurrencySelectorComponent {
  readonly countries = signal(countries);
  readonly selectedCountry = signal(countries[0]);
  readonly selectedCurrency = linkedSignal(
    () => this.selectedCountry().defaultCurrency
  );

  protected selectCountry(name: string): void {
    const country = this.countries().find((candidate) => candidate.name === name);
    if (country) {
      this.selectedCountry.set(country);
    }
  }
}
