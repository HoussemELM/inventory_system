import { UserModel } from "../models/UserModel";
import { baseUrl } from "../utils/constants";

export default class UserService {
  static async getAllUsersByRole(role: string): Promise<UserModel[]> {
    try {
      const response = await fetch(`${baseUrl}/user/role/${role}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      const usersArray: UserModel[] = json.map((element: any) => ({
        phone: element.phone,
        id: element.id,
        role: element.role,
        fullname: element.fullname,
      }));

      return usersArray;

    } catch (error) {
     return []
    }
  }

  static async deleteUserById(id: number): Promise<any> {
    try {
      const response = await fetch(`${baseUrl}/user/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });

      // Check if response is successful
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();

    } catch (error) {
     console.error("Error deleting user:", error);
      throw error;
    }
  }
}
