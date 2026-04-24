import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.scss'],
})
export class ServiciosComponent {
  servicios = [
    {
      titulo: 'Reparación de móviles',
      descripcion: 'Cambio de pantallas, baterías, conectores y reparación general.',
      icono: 'fa-mobile-alt',
    },
    {
      titulo: 'Reparación de portátiles',
      descripcion: 'Formateo, limpieza interna, cambio de disco SSD y ampliación RAM.',
      icono: 'fa-laptop',
    },
    {
      titulo: 'Montaje de ordenadores',
      descripcion: 'Equipos gaming, oficina y estaciones de trabajo personalizadas.',
      icono: 'fa-desktop',
    },
    {
      titulo: 'Soporte técnico',
      descripcion: 'Asistencia presencial y remota para empresas y particulares.',
      icono: 'fa-headset',
    },
  ];
}
