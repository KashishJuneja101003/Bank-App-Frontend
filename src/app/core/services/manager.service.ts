import { HttpClient } from "@angular/common/http";
import { Transaction } from "../../shared/models/transaction.model";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class ManagerService {

  private baseUrl = 'http://localhost:8080/manager';

  constructor(private http: HttpClient) {}

  getPendingTransactions() {
    return this.http.get<Transaction[]>(`${this.baseUrl}/pending-transactions`);
  }

  approve(id: string) {
  const token = localStorage.getItem('token');
  return this.http.patch(
    `${this.baseUrl}/pending-transactions/approve/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      responseType: 'text' // <-- add this
    }
  );
}

decline(id: string) {
  const token = localStorage.getItem('token');
  return this.http.patch(
    `${this.baseUrl}/pending-transactions/decline/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      responseType: 'text'
    }
  );
}

}
