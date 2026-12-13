import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard-page.component';
import { EquipmentPageComponent } from './pages/equipment-page.component';
import { EquipmentDetailPageComponent } from './pages/equipment-detail-page.component';
import { ReservationsPageComponent } from './pages/reservations-page.component';
import { AdminPageComponent } from './pages/admin-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { RegisterPageComponent } from './pages/register-page.component';
import { AboutPageComponent } from './pages/about-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'pregled', pathMatch: 'full' },
  { path: 'pregled', component: DashboardPageComponent, title: 'Pregled | GearRent' },
  { path: 'oprema', component: EquipmentPageComponent, title: 'Katalog opreme | GearRent' },
  { path: 'oprema/:id', component: EquipmentDetailPageComponent, title: 'Podrobnosti opreme | GearRent' },
  { path: 'rezervacije', component: ReservationsPageComponent, title: 'Moje rezervacije | GearRent' },
  { path: 'administracija', component: AdminPageComponent, title: 'Administracija | GearRent' },
  { path: 'prijava', component: LoginPageComponent, title: 'Prijava | GearRent' },
  { path: 'registracija', component: RegisterPageComponent, title: 'Registracija | GearRent' },
  { path: 'o-aplikaciji', component: AboutPageComponent, title: 'O aplikaciji | GearRent' },
  { path: '**', redirectTo: 'pregled' }
];
