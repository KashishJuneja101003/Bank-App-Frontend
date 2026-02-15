import { TransactionApprovalStatus } from "../enums/TransactionApprovalStatus";
import { TransactionType } from "../enums/TransactionType";

export interface Transaction {
  transactionId: string;
  accountNumber: string;
  transactionType: TransactionType;
  amount: number;
  timestamp: string;
  performedById: number;
  transactionApprovalStatus: TransactionApprovalStatus;
  approvedBy?: number;
}
