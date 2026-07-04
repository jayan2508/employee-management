import { RoleEnum } from "../enum/user-role.enum";

export interface AuthDataInterface {
  token?: string;
  role?: string;
  user?: any;
}