import { Component } from '@angular/core';
import { NavbarComponent } from './_components/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { UiBaseComponent } from './_components/ui-base/ui-base.component';
import { CertificadoFormComponent } from './pages/certificado-form/certificado-form.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    CommonModule,
    UiBaseComponent,
    CertificadoFormComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'gerador-certificado';
  exibeNavbar = false;
}
