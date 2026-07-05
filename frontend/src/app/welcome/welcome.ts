import { Component } from '@angular/core';
import { App } from '../app';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WelcomeData } from '../service/data/welcome-data';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {


  name = ''
  message: String = 'Some welcome message';
  messageFromService: string | null = null;



  constructor(private route: ActivatedRoute,
    private welcomeData: WelcomeData,
    private cdr: ChangeDetectorRef
  ) {

  }

  ngOnInit() {
    // console.log(this.message);
    // console.log(this.route.snapshot.params['name']);
    this.name = this.route.snapshot.params['name'];

  }


  getWelcomeMessage() {
    this.welcomeData.executeHelloWorldService().subscribe({
      next: response => this.handleSuccessResponse(response),
      error: error => this.handleErrorResponse(error)
    });
  }

  handleSuccessResponse(response: any) {
    this.messageFromService = response.message;
    this.cdr.detectChanges();
  }

  handleErrorResponse(error: any) {
    this.messageFromService = error.error.message
  }

  getWelcomeMessageWithParameter() {
    this.welcomeData.executeHelloWorldServiceWithPathVariable(this.name).subscribe({
      next: response => this.handleSuccessResponse(response),
      error: error => this.handleErrorResponse(error)
    });
  }








}

//PRACTICE-CONNECTING ANGULAR FRONTEND TO SPRINGBOOT BACKEND.
// getWelcomeMessage() {
//   // console.log("get welcome message")
//   // this.welcomeData.executeHelloWorldService()
//   this.welcomeData.executeHelloWorldService().subscribe(
//     response => this.handleSuccessfulResponse(response)

//   );

//   console.log("last line of get welcome message")


// }

// handleSuccessfulResponse(response: any) {
//   // console.log(response);
//   // console.log(response.message)
//   this.messageFromService = response.message

// }