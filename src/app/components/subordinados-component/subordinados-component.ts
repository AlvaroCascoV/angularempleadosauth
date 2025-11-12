import { Component } from '@angular/core';
import { ServiceEmpleados } from '../../services/service.empleados';
import { Router } from '@angular/router';
import { Empleado } from '../../models/empleados';

@Component({
  selector: 'app-subordinados',
  standalone: false,
  templateUrl: './subordinados-component.html',
  styleUrl: './subordinados-component.css',
})
export class SubordinadosComponent {
  public subordinados!: any;

  constructor(private _service: ServiceEmpleados, private _router: Router) {}

  ngOnInit(): void {
    if (!this._service.isLoggedIn()) {
      this._router.navigate(['/login']);
      return;
    }

    this._service.getSubordinados().subscribe((response) => {
      this.subordinados = response;
    });
  }
}
