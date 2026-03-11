import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-registro-usuarios',
  standalone: true,            
  imports: [FormsModule, CommonModule],
  templateUrl: './registro-usuarios.html',
styleUrls: ['./registro-usuarios.css'],
})
export class RegistroUsuarios  implements OnInit  {



  usuarios: Usuario[] = [];


  nuevoUsuario: Usuario = {
    username: '',
    password: ''
  };

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

 cargarUsuarios() {
  this.usuarioService.obtenerUsuarios().subscribe({
    next: (data) => {
      console.log('Usuarios recibidos:', data);  // verifica que llegue la data
      this.usuarios = data;
    },
    error: (err) => console.error('Error al obtener usuarios', err)
  });
}
  crearUsuario() {
    this.usuarioService.crearUsuario(this.nuevoUsuario).subscribe(() => {
      this.nuevoUsuario = { username: '', password: '' };
      this.cargarUsuarios();
    });
  }
}
