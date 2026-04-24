import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ContactMessage } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  sendMessage(message: ContactMessage): Observable<{ success: boolean; message: string }> {
    // Simula envío a API con delay
    return of({
      success: true,
      message: 'Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto.',
    }).pipe(delay(800));
  }
}
