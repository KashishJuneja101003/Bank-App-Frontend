import { AccountStatus } from "../enums/AccountStatus";
import { AccountType } from "../enums/AccountType";
import { Gender } from "../enums/Gender";

export interface Address {
  houseNo: number;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Account {
  accountNumber: string;
  ownerName: string;
  balance: number;
  ifscCode: string;
  accountStatus: AccountStatus;
  accountType: AccountType;
  creationDate: string;
  lastUpdationDate: string;
  ownerGender: Gender;
  dateOfBirth: string;
  phoneNumber: string;
  email: string;
  panNumber: string;
  aadharNumber: string;
  address: Address;
}
