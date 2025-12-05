import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form: FormGroup;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['admin@test.com', [Validators.required, Validators.email]],
      password: ['admin123', Validators.required]
    });
  }

  submit() {
    const { email, password } = this.form.value;
    if (this.auth.login(email, password)) {
      this.router.navigate(['/board']);
    } else {
      this.error = 'Invalid credentials';
    }
  }
}
