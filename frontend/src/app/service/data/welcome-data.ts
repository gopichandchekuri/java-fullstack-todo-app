import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';



export class HelloWorldBean {

  message: string;
  constructor(message: string) {
    this.message = message;


  }
}


@Injectable({
  providedIn: 'root',
})
export class WelcomeData {
  constructor(
    private http: HttpClient
  ) {

  }

  executeHelloWorldService() {
    return this.http.get<HelloWorldBean>("http://localhost:8080/hello-world-bean");
  }

  executeHelloWorldServiceWithPathVariable(name: any) {
    return this.http.get<HelloWorldBean>(`http://localhost:8080/hello-world/path-variable/${name}`);
  }



}


//PRACTICE
// executeHelloWorldService() {
//   return this.http.get<HelloWorldBean>('http://localhost:8080/hello-world-bean');

//   // console.log("Execute hello world service")
// }

// @Injectable({
//   providedIn: 'root',
// })

// export class HelloWorldBean {
//   message: string;

//   constructor(message: string) {
//     this.message = message;
//   }
// }
