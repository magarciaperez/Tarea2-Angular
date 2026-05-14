import { Component } from '@angular/core';
import { UsuariosServicio } from '../usuarios-servicio';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class Usuarios {
  usuarios: any[] = [];

  constructor(private usuariosServicio: UsuariosServicio) {}

  cargarUsuarios(): void {
    this.usuariosServicio.getUsuarios().subscribe({
      next: (data) => this.usuarios = data,
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }
}
