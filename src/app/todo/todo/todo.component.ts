import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo, TodoStatus } from '../model/todo';
import { TodoService } from '../service/todo.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  imports: [FormsModule],
})
export class TodoComponent {
  private todoService = inject(TodoService);

  readonly statuses: TodoStatus[] = ['waiting', 'in progress', 'done'];

  // Champs du formulaire
  name = signal('');
  content = signal('');

  // Bouton "add" désactivé si un champ est vide
  isFormInvalid = computed(() => !this.name().trim() || !this.content().trim());

  // Les 3 listes, recalculées automatiquement quand les todos changent
  todosByStatus = computed(() => {
    const result: Record<TodoStatus, Todo[]> = {
      'waiting': [],
      'in progress': [],
      'done': [],
    };
    for (const todo of this.todoService.todos()) {
      result[todo.status()].push(todo);   
  }
    return result;
  });

  addTodo(): void {
    this.todoService.addTodo(this.name(), this.content());
    this.name.set('');
    this.content.set('');
  }

  deleteTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo.id);
  }

  getStatusLabel(status: TodoStatus): string {
    const labels: Record<TodoStatus, string> = {
      'waiting': 'Waiting Todos',
      'in progress': 'In Progress Todos',
      'done': 'Done Todos',
    };
    return labels[status];
  }
}