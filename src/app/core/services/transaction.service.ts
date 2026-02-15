import { HttpClient } from "@angular/common/http";
import { Transaction } from "../../shared/models/transaction.model";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class TransactionService {

  private baseUrl = 'http://localhost:8080/transactions';

  constructor(private http: HttpClient) {}

  deposit(accountNumber: string, amount: number) {
    const token = localStorage.getItem('token');
    return this.http.post(
      `${this.baseUrl}/deposit/${accountNumber}`, 
      amount,
      { 
        headers: {
          Authorization: `Bearer ${token}`
        },
        responseType: 'text' 
      },
    );
  }

  withdraw(accountNumber: string, amount: number) {
    const token = localStorage.getItem('token');
    return this.http.post<{message: String; pendingApproval: boolean}>(
      `${this.baseUrl}/withdraw/${accountNumber}`, 
      amount, 
      { 
        headers: {
          Authorization: `Bearer ${token}`
        },
      },
    );
  }

  transfer(from: string, to: string, amount: number) {
    const token = localStorage.getItem('token');
    return this.http.post(
      `${this.baseUrl}/transfer/${from}/${to}`, 
      amount,
      { 
        headers: {
          Authorization: `Bearer ${token}`
        },
        responseType: 'text' 
      },
    );
  }

  getByAccount(accountNumber: string) {
    return this.http.get<Transaction[]>(`${this.baseUrl}/account/${accountNumber}`);
  }
}
