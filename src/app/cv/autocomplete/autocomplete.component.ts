import { Component, inject } from "@angular/core";
import { ReactiveFormsModule, AbstractControl, FormBuilder } from "@angular/forms";
import { Observable, of } from "rxjs";
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  startWith,
  switchMap,
} from "rxjs/operators";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
})
export class AutocompleteComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly cvService = inject(CvService);

  readonly form = this.formBuilder.group({
    search: [""],
  });

  get search(): AbstractControl {
    return this.form.get("search")!;
  }

  readonly matchingCvs$: Observable<Cv[]> = this.search.valueChanges.pipe(
    startWith(""),
    map((value) => String(value).trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((name) => (name ? this.cvService.selectByName(name) : of([]))),
    catchError(() => of([])),
  );

  readonly selectedCv$ = this.cvService.selectCv$;

  readonly selectCv = (cv: Cv): void => {
    this.cvService.selectCv(cv);
  };
}
