import { Component, OnInit } from '@angular/core';
import { EmployeeService } from './services/employee-service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [FormsModule,CommonModule ]
})
export class App implements OnInit {

  employees: any[] = [];
  name: string = '';

  constructor(private empService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  addEmployee() {
    const emp = { name: this.name };

    this.empService.addEmployee(emp).subscribe(() => {
      this.name = '';
      this.loadEmployees(); // refresh list
    });
  }
}