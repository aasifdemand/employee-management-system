import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee';
import { Router } from '@angular/router';
import { CreateEmployeeDto } from '../../dtos/create-employee';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-create-employee',
  imports: [ReactiveFormsModule,],
  templateUrl: './create-employee.html',

})
export class CreateEmployee {

  isLoading = signal<boolean>(false)
  isError = signal<string>("")

  constructor(private employeeService: EmployeeService, private router: Router) { }

  employeeForm = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^[0-9]{10}$/), Validators.maxLength(10), Validators.minLength(10)] }),
    salary: new FormControl<number | null>(null, [Validators.required]),
    department: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    position: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    joinedDate: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  get name() {
    return this.employeeForm.get('name');
  }

  get email() {
    return this.employeeForm.get('email');
  }

  get phone() {
    return this.employeeForm.get('phone');
  }


  get salary() {
    return this.employeeForm.get('salary');
  }

  get department() {
    return this.employeeForm.get('department');
  }

  get position() {
    return this.employeeForm.get('position');
  }


  get joinedDate() {
    return this.employeeForm.get('joinedDate');
  }


  onSubmit() {
    if (this.employeeForm.invalid) return;

    this.isLoading.set(true);
    this.isError.set('');

    this.employeeService
      .createEmployee(this.employeeForm.value as CreateEmployeeDto)
      .pipe(
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
          this.isError.set(err?.error?.message || 'Something went wrong');
        },
      });
  }

}
