import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) { }


  @Post("create")
  async createEmployee(@Body() employee: CreateEmployeeDto) {
    return await this.employeeService.createEmployee(employee)
  }

  @Get("")
  async getEmployees() {
    return await this.employeeService.getEmployees()
  }

  @Get(":id")
  async getEmployee(@Param("id") id: string) {
    return await this.employeeService.getEmployeeById(id)
  }

  @Patch(":id")
  async updateEmployee(@Param("id") id: string, @Body() employee: UpdateEmployeeDto) {
    return await this.employeeService.updateEmployee(employee, id)
  }


  @Delete(":id")
  async deleteEmployee(@Param("id") id: string) {
    return await this.employeeService.deleteEmployee(id)
  }
}
