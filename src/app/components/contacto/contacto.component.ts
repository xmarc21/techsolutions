import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.scss'],
})
export class ContactoComponent {
  contactoForm;
  enviado = false;
  error = false;
  enviando = false;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
  ) {
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  enviarFormulario() {
    if (this.contactoForm.valid) {
      this.enviando = true;
      this.contactService.sendMessage(this.contactoForm.value as any).subscribe({
        next: () => {
          this.enviado = true;
          this.enviando = false;
          this.error = false;
          this.contactoForm.reset();
        },
        error: () => {
          this.error = true;
          this.enviando = false;
        },
      });
    } else {
      this.contactoForm.markAllAsTouched();
    }
  }
}
