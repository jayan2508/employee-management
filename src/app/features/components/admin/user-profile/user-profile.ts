import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';

@Component({
  selector: 'app-user-profile',
  imports: [
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzDatePickerModule,
    NzRadioModule,
    NzCheckboxModule,
    NzButtonModule,
    NzIconModule,
  ],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.scss',
})
export class UserProfile {
  employeeForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phoneNumber: new FormControl(''),
    dob: new FormControl(null),
    gender: new FormControl(''),
    address: new FormControl(''),

    jobTitle: new FormControl('', Validators.required),
    department: new FormControl('', Validators.required),
    employmentType: new FormControl('Full-time'),
    workLocation: new FormControl('Office - HQ'),
    startDate: new FormControl(null),
    employeeId: new FormControl('EMP001'),
    manager: new FormControl(''),
    role: new FormControl('Employee', Validators.required),

    status: new FormControl('active'),
  });

  save() {
    console.log(this.employeeForm.value);
  }
}
