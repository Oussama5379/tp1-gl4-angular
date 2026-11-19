import { signal, WritableSignal } from "@angular/core";

export type TodoStatus = 'waiting' | 'in progress' | 'done';

export class Todo {
  readonly status: WritableSignal<TodoStatus>;

  constructor(
    public id: number = 0,
    public name: string = '',
    public content: string = '',
  ) {
    this.status = signal('waiting');
  }
}
