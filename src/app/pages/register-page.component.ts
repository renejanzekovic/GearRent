import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserPlus, faEnvelope, faLock, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({ selector: 'app-register-page', standalone: true, imports: [FormsModule, RouterLink, FontAwesomeModule, MatButtonModule, MatFormFieldModule, MatInputModule], templateUrl: './register-page.component.html', styleUrl: './register-page.component.css' })
export class RegisterPageComponent { readonly icons = { user: faUserPlus, email: faEnvelope, lock: faLock, arrow: faArrowRight }; fullName = ''; email = ''; password = ''; message = ''; submit(): void { this.message = 'Registracijski obrazec je vzorčen. Podatki se ne shranijo.'; } }
