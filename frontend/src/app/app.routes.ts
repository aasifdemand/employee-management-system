import { Routes } from '@angular/router';
import { Employees } from './pages/employees/employees';
import { CreateEmployee } from './pages/create-employee/create-employee';
import { UpdateEmployee } from './pages/update-employee/update-employee';

export const routes: Routes = [
  {
    path: "",
    component: Employees
  },
  {
    path: "employee/create",
    component: CreateEmployee
  },
  {
    path: "employee/:id",
    component: UpdateEmployee
  }
];
