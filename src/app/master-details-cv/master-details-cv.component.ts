import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { CvService } from '../cv/services/cv.service';
import { ItemComponent } from '../cv/item/item.component';

@Component({
  selector: 'app-master-details-cv',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ItemComponent],
  templateUrl: './master-details-cv.component.html',
  styleUrl: './master-details-cv.component.css',
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);

  cvs = toSignal(
    this.cvService.getCvs().pipe(catchError(() => of(this.cvService.getFakeCvs()))),
    { initialValue: [] },
  );
}
