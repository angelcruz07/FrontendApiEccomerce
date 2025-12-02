import axios from "axios";
import type { User } from "../interfaces/user.interface";

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  id_role?: number;
}

export const createUser = async (userData: CreateUserData): Promise<User> => {
  try {
    const response = await axios.post<User>("/api/users", userData);
    return response.data;
  } catch (error) {
    console.error("Error al crear usuario:", error);
    throw error;
  }
};
