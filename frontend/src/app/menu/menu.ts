import { Component } from '@angular/core';
import { Welcome } from '../welcome/welcome';
import { Todo } from '../list-todos/list-todos';
import { Login } from '../login/login';
import { RouterLink } from '@angular/router';
import { HardcodedAuthentication } from '../service/hardcoded-authentication';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  // isUserLoggedIn: boolean = false;
  constructor(public hardcodedAuthentication: HardcodedAuthentication) {

  }
  ngOnInit() {

    // this.isUserLoggedIn = this.hardcodedAuthentication.isUserLoggedIn();

  }

}
