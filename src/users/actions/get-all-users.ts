import axios from "axios";
import type { UserResponse } from "../interfaces/user-response.interface";
import type { User } from "../interfaces/user.interface";

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const response = await axios.get<UserResponse>("/api/users");

    console.log("Respuesta completa de la API:", response.data);

    return response.data.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
    }));
  } catch (e) {
    console.log("error", e);
  }
};
