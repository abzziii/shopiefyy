// ...existing code...
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, ValidationErrors, AbstractControl } from '@angular/forms';
import { RouterLink, Router } from "@angular/router";
import { AuthService } from '../../../services/api/auth.service';

// function passwordMatchValidator(
//   control: AbstractControl
// ): ValidationErrors | null {

//   const password = control.get('password')?.value;
//   const confirmPassword = control.get('confirmPassword')?.value;

//   if (!confirmPassword) {
//     return null;
//   }

//   return password === confirmPassword
//     ? null
//     : { passwordMismatch: true };
// }

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})

export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private navigation: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {

    this.registerForm = this.fb.group({
      name: ['', [     Validators.required,  Validators.minLength(2)  ]],
      email: ['', [  Validators.required,  Validators.email ]],

      phone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],

      password: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],

      confirmPassword: ['', [
        Validators.required
      ]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit(): void {

    this.submitted = true;

    if (this.registerForm.invalid) {
      return;
    }

    const { confirmPassword, ...registerData } =
      this.registerForm.value;
    if (this.registerForm.value.password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    this.authService.register(registerData).subscribe({
      next: (response: any) => {
        console.log('Register Success:', response);
        alert('Registration Successful!');
        this.navigation.navigate(['/login']);
      },
      error: (error: { error: { message: any; }; }) => {
        console.error('Register Error:', error);
       alert(
          error.error?.message || 'Registration Failed'
        );

      }

    });

  }
}
