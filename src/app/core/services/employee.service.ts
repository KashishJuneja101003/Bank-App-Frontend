  import { HttpClient } from "@angular/common/http";
  import { Employee } from "../../shared/models/employee.model";
  import { Injectable } from "@angular/core";

  @Injectable({ providedIn: 'root' })
  export class EmployeeService {

    private baseUrl = 'http://localhost:8080/employees';

    constructor(private http: HttpClient) {}

    getAll() {
      return this.http.get<Employee[]>(this.baseUrl);
    }

    getById(id: number) {
      return this.http.get<Employee>(`${this.baseUrl}/${id}`);
    }

    create(data: any) {
      return this.http.post<Employee>(this.baseUrl, data);
    }

    update(id: number, data: any) {
      return this.http.put<Employee>(`${this.baseUrl}/${id}`, data);
    }

    delete(id: number) {
      return this.http.delete(`${this.baseUrl}/${id}`);
    }
  }
