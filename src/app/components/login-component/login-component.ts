import { Component, ElementRef, ViewChild } from '@angular/core';
import { ServiceEmpleados } from '../../services/service.empleados';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  @ViewChild('cajauser') cajaUser!: ElementRef;
  @ViewChild('cajapass') cajaPass!: ElementRef;
  public token!: string;

  constructor(private _service: ServiceEmpleados, private _router: Router) {}

  login(): void {
    let nombre = this.cajaUser.nativeElement.value;
    let contra = this.cajaPass.nativeElement.value;

    this._service.loginPost(nombre, contra).subscribe((response) => {
      console.log(nombre + ', ' + contra);
      this.token = response.response;
      this._service.setToken(this.token);
      console.log(this.token);
      this._router.navigate(['/usuario']);
    });
  }
}
