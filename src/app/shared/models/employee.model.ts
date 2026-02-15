import { Role } from "../enums/Role";
export interface Employee {
  employeeId: number;
  name: string;
  email: string;
  role: Role;
  managerId?: number;
}
