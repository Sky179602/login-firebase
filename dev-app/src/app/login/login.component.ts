import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../shared/auth.service';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { UserService } from '../shared/user.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, FormsModule, MatTabsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  activeIndex = 0;
  @ViewChild('invalid') invalid!: ElementRef;

  loginForm: FormGroup;

  constructor(
    private auth: AuthService,
    private route: Router,
    private userService: UserService
  ) {
    this.loginForm = new FormGroup({
      password: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
    });
  }

  onSubmit() {
    if (this.activeIndex == 0) {
      this.auth
        .login(
          this.loginForm.controls['email'].value,
          this.loginForm.controls['password'].value
        )
        .then(() => {
          this.userService.setRole(this.loginForm.controls['email'].value);
          this.route.navigate(['/Dashboard']);
        })
        .catch((error) => {
          const modal = new Modal(this.invalid.nativeElement);
          modal.show();
        });
    } else {
      this.auth
        .register(
          this.loginForm.controls['email'].value,
          this.loginForm.controls['password'].value
        )
        .then(() => {
          this.route.navigate(['/Dashboard']);
        })
        .catch((error) => {
          const modal = new Modal(this.invalid.nativeElement);
          modal.show();
        });
    }
  }

  onTabChange(event: MatTabChangeEvent) {
    this.loginForm.reset();
    this.activeIndex = event.index;
  }
}
