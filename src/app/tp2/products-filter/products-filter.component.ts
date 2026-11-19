import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PRODUCTS } from './product.data';

@Component({
  selector: 'app-products-filter',
  imports: [],
  standalone: true,
  templateUrl: './products-filter.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './products-filter.component.css',
})
export class ProductsFilterComponent {
  readonly products = PRODUCTS;
  readonly categories = [...new Set(this.products.map((product) => product.category))];
  readonly search = signal('');
  readonly category = signal('');
  readonly filteredProducts = computed(() => {
    const search = this.search().trim().toLowerCase();
    const category = this.category();

    return this.products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search);
      const matchesCategory = !category || product.category === category;
      return matchesSearch && matchesCategory;
    });
  });

  protected reset() {
    this.search.set('');
    this.category.set('');
  }
}
