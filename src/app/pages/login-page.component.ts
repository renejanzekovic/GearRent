import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faLock, faArrowRight, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({ selector: 'app-login-page', standalone: true, imports: [FormsModule, RouterLink, FontAwesomeModule, MatButtonModule, MatFormFieldModule, MatInputModule], templateUrl: './login-page.component.html', styleUrl: './login-page.component.css' })
export class LoginPageComponent { readonly icons = { email: faEnvelope, lock: faLock, arrow: faArrowRight, shield: faShieldHalved }; email = ''; password = ''; message = ''; submit(): void { this.message = 'To je predstavitveni obrazec. Prava prijava še ni povezana s strežnikom.'; } }
