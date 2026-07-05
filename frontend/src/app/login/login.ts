import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Welcome } from '../welcome/welcome';
import { HardcodedAuthentication } from '../service/hardcoded-authentication';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = 'gopichand'
  password = ''
  errorMessage = 'Invalid Credentials'
  invalidLogin = false

  //Router
  //Angular.giveMeRouter --old method
  //Depenemcy Injection

  constructor(private router: Router,
    private hardCodedAuthentication: HardcodedAuthentication) { }

  ngOnInit() {

  }

  handleLogin() {
    // console.log(this.username);
    // if(this.username==='gopichand' && this.password==='dummy'){
    //Redirect to the welcome page

    if (this.hardCodedAuthentication.authenticate(this.username, this.password)) {
      this.router.navigate(['welcome', this.username])
      this.invalidLogin = false
    } else {
      this.invalidLogin = true
    }
  }

}
