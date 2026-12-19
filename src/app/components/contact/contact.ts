
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  contactData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  successMessage = '';
  errorMessage = '';
  isLoading = false;

  constructor(private http: HttpClient) {}

  sendMessage() {
    this.successMessage = '';
    this.errorMessage = '';
    this.isLoading = true;

    this.http.post(
      'http://localhost:8080/api/contact',
      this.contactData,
      { responseType: 'text' }
    ).subscribe({
      next: (response) => {
        this.successMessage = response;
        this.contactData = {
          name: '',
          email: '',
          subject: '',
          message: ''
        };
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Message could not be sent. Please try again.';
        console.error(error);
        this.isLoading = false;
      }
    });
  }
}
 