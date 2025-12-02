import axios from "axios";

export const deleteUser = async (id: number): Promise<void> => {
  try {
    await axios.delete(`/api/users/${id}`);
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    throw error;
  }
};

