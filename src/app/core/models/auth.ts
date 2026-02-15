import { UserAddress, UserRole } from "./user.model";
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  avatarUrl: string;
  address: UserAddress;
  createdAt: string;
  role: UserRole;
}
