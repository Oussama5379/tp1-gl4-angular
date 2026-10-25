import { Injectable, signal } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private nextId = 1;
  private readonly _todos = signal<Todo[]>([]);

  /** Lecture seule : les composants ne peuvent pas modifier le signal directement */
  readonly todos = this._todos.asReadonly();

  addTodo(name: string, content: string): void {
    const todo = new Todo(this.nextId++, name.trim(), content.trim());
    this._todos.update((todos) => [...todos, todo]);
  }

  deleteTodo(id: number): void {
    this._todos.update((todos) => todos.filter((t) => t.id !== id));
  }
}