import { Component } from '@angular/core';
import { ServiceEmpleados } from '../../services/service.empleados';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
})
export class MenuComponent {
  constructor(public _service: ServiceEmpleados, private _router: Router) {}

  logout(): void {
    this._service.removeToken();
    this._router.navigate(['/login']);
  }
}
