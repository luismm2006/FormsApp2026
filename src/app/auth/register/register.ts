import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, SwalComponent],
  templateUrl: './register.html',
})
export class Register {

  @ViewChild('swalSuccess') swalSuccess!: SwalComponent;
  @ViewChild('swalError') swalError!: SwalComponent;

  private router = inject(Router);
  private fb = inject(FormBuilder);
  private service = inject(AuthService);

  registerForm: FormGroup = this.fb.group({
    name: ["", [Validators.required]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required]]
  });

  register() {
    if(!this.registerForm.valid){
      this.swalError.fire();
    }
    const { name, email, password } = this.registerForm.value;
    this.service.register(name, email, password)
      .subscribe({
        next: () => {
          this.swalSuccess.fire(),
          this.router.navigate(['/auth/login']);
        },
        error: () => this.swalError.fire()
      });
  }
}
