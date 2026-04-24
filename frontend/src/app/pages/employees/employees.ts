import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { EmployeeService } from '../../services/employee';
import { Employee } from '../../models/employee';
import { Router, RouterLink } from "@angular/router";
import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { LucideAngularModule, Pencil, Trash2 } from 'lucide-angular';
@Component({
  selector: 'app-employees',
  imports: [RouterLink, UpperCasePipe, TitleCasePipe, DatePipe, LucideAngularModule],
  templateUrl: './employees.html',

})
export class Employees implements OnInit {


  employees: WritableSignal<Employee[] | undefined> = signal<Employee[] | undefined>(undefined)
  constructor(private employeeService: EmployeeService, private router: Router) { }


  ngOnInit() {
    this.employeeService.getEmployees().subscribe((data) => {
      this.employees.set(data)
    })

  }

  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  handleDelete(id: string) {
    this.employeeService.deleteEmployee(id).subscribe((data) => {
      this.employees.update((val) => {
        return val?.filter((employee) => employee.id.toString() !== id)
      })
    })
  }
  handleEdit(id: string) {
    this.router.navigate([`/employee/${id}`])
  }
}
