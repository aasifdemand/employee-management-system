import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateEmployeeDto } from '../../dtos/create-employee';
import { Employee } from '../../models/employee';
import { finalize } from 'rxjs';


@Component({
  selector: 'app-update-employee',
  imports: [ReactiveFormsModule],
  templateUrl: './update-employee.html',

})
export class UpdateEmployee implements OnInit {
  isLoading = signal<boolean>(false)
  isError = signal<string>("")
  idParam = signal("")
  employee = signal<Employee | null>(null)

  constructor(private employeeService: EmployeeService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.idParam.set(params["id"]);

      this.employeeService.getEmployeeById(params["id"])
        .subscribe((data) => {
          this.employee.set(data);

          this.employeeUpdateForm.patchValue({
            name: data.name,
            email: data.email,
            phone: data.phone,
            salary: Number(data.salary),
            department: data.department,
            position: data.position,
            joinedDate: data.joinedDate?.split('T')[0],
          });
        });
    });
  }

  employeeUpdateForm = new FormGroup({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^[0-9]{10}$/), Validators.maxLength(10), Validators.minLength(10)] }),
    salary: new FormControl<number | null>(null, [Validators.required]),
    department: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    position: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    joinedDate: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  get name() {
    return this.employeeUpdateForm.get('name');
  }

  get email() {
    return this.employeeUpdateForm.get('email');
  }

  get phone() {
    return this.employeeUpdateForm.get('phone');
  }


  get salary() {
    return this.employeeUpdateForm.get('salary');
  }

  get department() {
    return this.employeeUpdateForm.get('department');
  }

  get position() {
    return this.employeeUpdateForm.get('position');
  }


  get joinedDate() {
    return this.employeeUpdateForm.get('joinedDate');
  }


  onSubmit() {
    if (this.employeeUpdateForm.invalid) return;

    this.isLoading.set(true);
    this.isError.set('');

    this.employeeService
      .updateEmployee(this.idParam(), this.employeeUpdateForm.value as UpdateEmployeeDto)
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
