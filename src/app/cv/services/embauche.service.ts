import { Injectable, signal } from '@angular/core';
import { Cv } from '../model/cv';

@Injectable({
  providedIn: 'root',
})
export class EmbaucheService {

  // changing the array into a private signal and making it read-only to disable modifications from outside
  #embauchees = signal<Cv[]>([]);
  embauchees = this.#embauchees.asReadonly();

  constructor() {}

  /**
   *
   * Retourne la liste des embauchees
   *
   * @returns CV[]
   *
   */
  getEmbauchees(): Cv[] {
    return this.embauchees();
  }

  /**
   *
   * Embauche une personne si elle ne l'est pas encore
   * Sinon il retourne false
   *
   * @param cv : Cv
   * @returns boolean
   */
  embauche(cv: Cv): boolean {
    if (this.embauchees().some((e) => e.id === cv.id)) {
      return false;
    }
    this.#embauchees.update((embauchees) => [...embauchees, cv]);
    return true;
  }
}
