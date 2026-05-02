import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  registerForm;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.registerForm.valid) {
      const pass = this.registerForm.value.password;
      const confirm = this.registerForm.value.confirmPassword;
      if (pass !== confirm) {
        alert('Las contraseñas no coinciden');
        return;
      }
      alert('Registro simulado exitoso');
      this.registerForm.reset();
      this.submitted = false;
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  goToLogin(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.router.navigate(['/login']);
      checkbox.checked = false;
    }
  }
}
