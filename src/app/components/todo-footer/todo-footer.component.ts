import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo.service';
import { TodoFilter } from '../../models/todo-filter.type';

@Component({
  selector: 'app-todo-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-footer.component.html',
  styleUrl: './todo-footer.component.css'
})
export class TodoFooterComponent {
  private todoService = inject(TodoService);

  get activeTodosCount(): number {
    return this.todoService.activeTodosCount();
  }

  get completedTodosCount(): number {
    return this.todoService.completedTodosCount();
  }

  get currentFilter(): TodoFilter {
    return this.todoService.filter();
  }

  get hasTodos(): boolean {
    return this.todoService.todos().length > 0;
  }

  setFilter(filter: TodoFilter): void {
    this.todoService.setFilter(filter);
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
  }
}
