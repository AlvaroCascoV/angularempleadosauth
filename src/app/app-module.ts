import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MenuComponent } from './components/menu-component/menu-component';
import { LoginComponent } from './components/login-component/login-component';
import { HomeComponent } from './components/home-component/home-component';
import { UsuarioComponent } from './components/usuario-component/usuario-component';
import { SubordinadosComponent } from './components/subordinados-component/subordinados-component';
import { ServiceEmpleados } from './services/service.empleados';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    MenuComponent,
    LoginComponent,
    HomeComponent,
    UsuarioComponent,
    SubordinadosComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), ServiceEmpleados],
  bootstrap: [App],
})
export class AppModule {}
