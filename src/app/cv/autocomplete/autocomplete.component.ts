import { Component, inject, ChangeDetectionStrategy, signal, computed, debounced } from "@angular/core";
import { FormBuilder, AbstractControl, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { debounceTime, distinctUntilChanged, switchMap, tap } from "rxjs";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { rxResource } from "@angular/core/rxjs-interop";
import { Cv } from "../model/cv";

const DEBOUNCE_MS = 300;


@Component({
    selector: "app-autocomplete",
    templateUrl: "./autocomplete.component.html",
    styleUrls: ["./autocomplete.component.css"],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ListComponent, CvCardComponent]
})
export class AutocompleteComponent {
  private cvService = inject(CvService)

  protected searchInput = signal('')

  private normalizedSearch = computed(() => this.searchInput().trim())

  private debouncedSearch = debounced(this.normalizedSearch, DEBOUNCE_MS)

  protected searchQuery = computed(() => {
    const term = this.debouncedSearch.value();
    return term ? term : undefined;
  });

  protected matchingCvs = rxResource({
    params: this.searchQuery,
    stream: ({ params }) => this.cvService.selectByName(params),
    defaultValue: [],
  });

  protected selectedCv = computed(() => {
  const selected = this.cvService.selectedCv();

  const results: Cv[] = this.matchingCvs.hasValue()
    ? this.matchingCvs.value()
    : [];

  return results.some((cv: Cv) => cv.id === selected?.id)
    ? selected
    : null;
  });
}
