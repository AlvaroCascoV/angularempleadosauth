import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Empleado } from '../../models/empleados';
import { ServiceEmpleados } from '../../services/service.empleados';

@Component({
  selector: 'app-usuario',
  standalone: false,
  templateUrl: './usuario-component.html',
  styleUrl: './usuario-component.css',
})
export class UsuarioComponent implements OnInit {
  public empleado!: Empleado;

  constructor(private _service: ServiceEmpleados, private _router: Router) {}

  ngOnInit(): void {
    if (!this._service.isLoggedIn()) {
      this._router.navigate(['/login']);
      return;
    }

    this._service.getUsuario().subscribe((response) => {
      this.empleado = response;
    });
  }
}
