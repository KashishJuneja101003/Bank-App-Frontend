import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Account } from "../../shared/models/account.model";

@Injectable({ providedIn: 'root' })
export class AccountService {

  private baseUrl = 'http://localhost:8080/accounts';

  constructor(private http: HttpClient) {}

  getByAccountNumber(accountNumber: string) {
    return this.http.get<Account>(`${this.baseUrl}/${accountNumber}`);
  }

  createAccount(data: any) {
    return this.http.post<Account>(this.baseUrl, data);
  }

  getAllAccounts() {
    return this.http.get<any>(`${this.baseUrl}/users`);
  }

  updateAccount(accountNumber: string, data: any) {
    return this.http.patch(`${this.baseUrl}/update/${accountNumber}`, data);
  }

  deleteAccount(accountNumber: string) {
    return this.http.delete(`${this.baseUrl}/delete/${accountNumber}`);
  }
}
