import { DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TodoData } from '../service/data/todo-data';
import { Router, RouterOutlet } from '@angular/router';

export class Todo {
  constructor(
    public id: number,
    public description: string,
    public done: boolean,
    public targetDate: string
  ) { }
}

@Component({
  selector: 'app-list-todos',
  imports: [DatePipe],
  templateUrl: './list-todos.html',
  styleUrl: './list-todos.css',
})
export class ListTodos implements OnInit {

  todos: Todo[] = [];
  message: string = ''

  constructor(
    private todoService: TodoData,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  refreshTodos() {
    this.todoService.retrieveAllTodos('houseofchekuri')
      .subscribe({
        next: (response) => {
          this.todos = response;
          this.cdr.detectChanges(); // force UI update
        }
      });
  }

  ngOnInit() {
    this.refreshTodos();
  }

  deleteTodo(id: any) {
    console.log(`Todo deleted successfully ${id}`);
    this.todoService.deleteTodo('houseofchekuri', id)
      .subscribe({
        next: () => {
          this.message = `Delete of the Todo ${id} successful`;
          this.refreshTodos();
        }
      });
  }
  updateTodo(id: any) {
    console.log(`update ${id}`);
    this.router.navigate(['todos', id])

  }
  addTodo() {
    this.router.navigate(['todos', -1])

  }

}