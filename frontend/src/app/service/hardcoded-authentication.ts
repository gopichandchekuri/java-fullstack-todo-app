import { Injectable } from '@angular/core';
import { retry } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HardcodedAuthentication {

  authenticate(username: string, password: string) {
    // console.log('before ' + this.isUserLoggedIn())
    if (username === 'gopichand' && password === 'chunchu') {
      sessionStorage.setItem('authenticatedUser', username);
      // console.log('after ' + this.isUserLoggedIn())
      return true;
    }
    else {
      return false;
    }

  }

  isUserLoggedIn() {
    let user = sessionStorage.getItem('authenticatedUser')
    return !(user == null)
  }

  logout() {
    sessionStorage.removeItem('authenticatedUser')
  }

}
