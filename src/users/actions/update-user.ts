import axios from "axios";
import type { User } from "../interfaces/user.interface";

export interface UpdateUserData {
  name: string;
  email: string;
}

export const updateUser = async (id: number, userData: UpdateUserData): Promise<User> => {
  try {
    const response = await axios.put<User>(`/api/users/${id}`, userData);
    return response.data;
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    throw error;
  }
};

