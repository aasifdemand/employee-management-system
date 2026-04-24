import { ConflictException, Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from 'src/entities/employee.entity';
import { Repository } from 'typeorm';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
    constructor(@InjectRepository(Employee) private employeeRepo: Repository<Employee>) { }
    async createEmployee(employee: CreateEmployeeDto) {
        const { name, email, phone, salary, department, position, joinedDate } = employee

        const employeeExists = await this.employeeRepo.findOne({ where: { email } })

        if (employeeExists) {
            throw new ConflictException("Employee already exists")
        }

        const newEmployee = this.employeeRepo.create({ name, email, phone, salary, department, position, joinedDate })

        return this.employeeRepo.save(newEmployee)
    }

    async getEmployees() {
        return await this.employeeRepo.find()
    }

    async getEmployeeById(id: string) {
        return await this.employeeRepo.findOne({ where: { id } })
    }

    async updateEmployee(updatedEmployee: UpdateEmployeeDto, id: string) {
        return await this.employeeRepo.update(id, updatedEmployee)
    }

    async deleteEmployee(id: string) {
        return await this.employeeRepo.delete(id)
    }
}
