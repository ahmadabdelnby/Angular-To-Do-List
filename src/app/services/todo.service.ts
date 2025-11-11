import { Injectable, signal, computed } from '@angular/core';
import { Todo } from '../models/todo.model';
import { TodoFilter } from '../models/todo-filter.type';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSignal = signal<Todo[]>(this.loadTodosFromStorage());
  private filterSignal = signal<TodoFilter>('all');

  public todos = this.todosSignal.asReadonly();
  public filter = this.filterSignal.asReadonly();

  public filteredTodos = computed(() => {
    const todos = this.todosSignal();
    const filter = this.filterSignal();

    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  });

  public activeTodosCount = computed(() => 
    this.todosSignal().filter(todo => !todo.completed).length
  );

  public completedTodosCount = computed(() => 
    this.todosSignal().filter(todo => todo.completed).length
  );

  addTodo(title: string): void {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTodo: Todo = {
      id: this.generateId(),
      title: trimmedTitle,
      completed: false,
      createdAt: new Date()
    };

    this.todosSignal.update(todos => [...todos, newTodo]);
    this.saveTodosToStorage();
  }

  toggleTodo(id: string): void {
    this.todosSignal.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
    this.saveTodosToStorage();
  }

  deleteTodo(id: string): void {
    this.todosSignal.update(todos => todos.filter(todo => todo.id !== id));
    this.saveTodosToStorage();
  }

  toggleAll(): void {
    const allCompleted = this.todosSignal().every(todo => todo.completed);
    this.todosSignal.update(todos =>
      todos.map(todo => ({ ...todo, completed: !allCompleted }))
    );
    this.saveTodosToStorage();
  }

  clearCompleted(): void {
    this.todosSignal.update(todos => todos.filter(todo => !todo.completed));
    this.saveTodosToStorage();
  }

  setFilter(filter: TodoFilter): void {
    this.filterSignal.set(filter);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private saveTodosToStorage(): void {
    try {
      localStorage.setItem('todos', JSON.stringify(this.todosSignal()));
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error);
    }
  }

  private loadTodosFromStorage(): Todo[] {
    try {
      const stored = localStorage.getItem('todos');
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
      }
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error);
    }
    return [];
  }
}
