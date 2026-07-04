import { LocalStorageService } from '../../../service/local-storage-service/local-storage.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../service/auth-service/auth.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Component, DestroyRef } from '@angular/core';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputModule } from 'ng-zorro-antd/input';
import { RoleEnum } from '../../../enum/user-role.enum';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    NzTabsModule,
    ReactiveFormsModule,
    NzInputModule,
    NzFormModule,
    NzSelectModule,
    CommonModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  RoleEnum = RoleEnum;
  loginForm!: FormGroup;
  registerForm!: FormGroup;
  isLogin = true;
  showReferName = false;
  passwordVisible = false;
  registerPasswordVisible = false;
  selectedTabIndex = 0;

  constructor(
    private router: Router,
    private destroyRef: DestroyRef,
    private authService: AuthService,
    private message: NzMessageService,
    private localStorageService: LocalStorageService,
  ) {}

  ngOnInit(): void {
    this.createFrom();
  }

  createFrom(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });

    this.registerForm = new FormGroup({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required),
      userName: new FormControl('', Validators.required),
      role: new FormControl(RoleEnum.User, Validators.required),
      referName: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      mobileNumber: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });

    this.toggleReferName(this.registerForm.get('role')?.value);

    // Listen for role changes
    this.registerForm
      .get('role')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((role) => {
        this.toggleReferName(role);
      });
  }

  toggleReferName(role: RoleEnum): void {
    const referNameControl = this.registerForm.get('referName');

    if (role === RoleEnum.SuperAdmin) {
      this.showReferName = false;

      referNameControl?.clearValidators();
      referNameControl?.reset();
    } else {
      this.showReferName = true;

      referNameControl?.setValidators([Validators.required]);
    }

    referNameControl?.updateValueAndValidity();
  }

  toggleAuth(isLogin: boolean): void {
    this.isLogin = isLogin;
  }

  onTabClick(tabName: string): void {
    this.isLogin = tabName === 'login' ? true : false;
    this.selectedTabIndex = this.isLogin ? 0 : 1;
  }

  login(): void {
    if (this.loginForm.invalid) {
      Object.values(this.loginForm.controls).forEach((control) => {
        control.markAsDirty();
        control.markAsTouched();
        control.updateValueAndValidity();
      });
      return;
    }
    this.authService
      .login(this.loginForm.value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.localStorageService.setItem('AuthData', response.data);
          this.message.success(response.message);
          this.loginForm.reset();
          switch (response.data.role) {
            case RoleEnum.SuperAdmin:
            case RoleEnum.Admin:
              this.router.navigate(['/admin/dashboard']);
              break;

            case RoleEnum.User:
              this.router.navigate(['/user/dashboard']);
              break;

            default:
              this.router.navigate(['/login']);
          }
        },
        error: (error) => {
          this.message.error(error?.error?.message || 'Login failed.');
        },
      });
  }

  register(): void {
    console.log(this.registerForm);
    if (this.registerForm.invalid) {
      Object.values(this.registerForm.controls).forEach((control) => {
        control.markAsDirty();
        control.markAsTouched();
        control.updateValueAndValidity();
      });
      return;
    }

    const payload = { ...this.registerForm.value };

    // Remove referName for Super Admin
    // if (payload.role === RoleEnum.SuperAdmin) {
    //   delete payload.referName;
    // }

    this.authService
      .register(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.localStorageService.setItem('AuthData', response.data);
          this.message.success(response.message);
          switch (response.data.role) {
            case RoleEnum.SuperAdmin:
            case RoleEnum.Admin:
              this.router.navigate(['/admin/dashboard']);
              break;

            case RoleEnum.User:
              this.router.navigate(['/user/dashboard']);
              break;

            default:
              this.router.navigate(['/login']);
          }
          this.registerForm.reset();
          this.selectedTabIndex = 0;
          this.isLogin = true;
        },
        error: (error) => {
          this.message.error(error?.error?.message || 'Registration failed.');
        },
      });
  }
}
