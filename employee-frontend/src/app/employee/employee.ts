import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee';
import { Employee } from '../employee';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.html'
})
export class EmployeeComponent implements OnInit {

  employees: Employee[] = [];
  employee: Employee = { name: '' };
  editId?: number;

  constructor(private service: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.service.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  save() {
    if (this.editId) {
      this.service.updateEmployee(this.editId, this.employee)
        .subscribe(() => {
          this.reset();
          this.loadEmployees();
        });
    } else {
      this.service.saveEmployee(this.employee)
        .subscribe(() => {
          this.reset();
          this.loadEmployees();
        });
    }
  }

  edit(emp: Employee) {
    this.employee = { ...emp };
    this.editId = emp.id;
  }

  delete(id: number) {
    this.service.deleteEmployee(id)
      .subscribe(() => this.loadEmployees());
  }

  reset() {
    this.employee = { name: '' };
    this.editId = undefined;
  }
}