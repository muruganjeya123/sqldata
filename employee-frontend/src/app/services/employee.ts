
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = 'http://localhost:8080/employees';

  constructor(private http: HttpClient) {}

  getEmployees() {
    return this.http.get<Employee[]>(this.baseUrl, { withCredentials: true });
  }

  saveEmployee(emp: Employee) {
    return this.http.post<Employee>(this.baseUrl, emp, { withCredentials: true });
  }

  updateEmployee(id: number, emp: Employee) {
    return this.http.put<Employee>(`${this.baseUrl}/${id}`, emp, { withCredentials: true });
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`, { withCredentials: true });
  }
}