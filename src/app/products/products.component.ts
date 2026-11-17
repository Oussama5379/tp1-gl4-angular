import { Component } from "@angular/core";
import {
  BehaviorSubject,
  Observable,
  concatMap,
  map,
  takeWhile,
  scan,
} from "rxjs";
import { Product } from "./dto/product.dto";
import { ProductService } from "./services/product.service";
import { Settings } from "./dto/product-settings.dto";

@Component({
  selector: "app-products",
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent {
  settings$= new BehaviorSubject<Settings>({limit:12,skip:0});
  
  products$: Observable<Product[]>;
  constructor(private productService:ProductService) {
    this.products$=this.settings$.pipe(
      concatMap((settings)=>this.productService.getProducts(settings)),
      takeWhile((response) => response.skip + response.limit < response.total, true),
      map((response)=>response.products),
      scan((allProducts, newProducts) => [...allProducts, ...newProducts], [] as Product[])
    )
    
  }

  loadMore(){
    const current=this.settings$.value;
    this.settings$.next({
      limit:current.limit,
      skip:current.skip+current.limit,
    });
  }




}
