import { ChangeDetectorRef, Component } from '@angular/core';
import { TodoData } from '../service/data/todo-data';
import { Todo } from '../list-todos/list-todos';
import { producerUpdateValueVersion } from '@angular/core/primitives/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-comp',
  imports: [FormsModule, CommonModule],
  templateUrl: './todo-comp.html',
  styleUrl: './todo-comp.css',
})
export class TodoComp {
  id: number = 0
  todo!: Todo
  constructor(
    private todoService: TodoData,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }



  ngOnInit() {
    this.id = this.route.snapshot.params['id']
    this.todo = new Todo(this.id, '', false, '')

    if (this.id != -1) {
      this.todoService.retrieveTodo('houseofchekuri', this.id)
        .subscribe({
          next: (data) => {
            this.todo = data;
            this.todo.targetDate = new Date(data.targetDate).toISOString().split('T')[0];
            this.cdr.detectChanges();
          }
        });
    }

  }
  saveTodo() {
    if (this.id === -1) {
      //create Todo
      this.todoService.createTodo('houseofchekuri', this.todo)
        .subscribe(
          data => {
            console.log(data)
            this.router.navigate(['todos'])
          }
        )
    }
    else {
      this.todoService.updateTodo('houseofchekuri', this.id, this.todo)
        .subscribe(
          data => {
            console.log(data)
            this.router.navigate(['todos'])
          }
        )


    }

  }

}
