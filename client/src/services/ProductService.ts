import { jwtDecode } from "jwt-decode";
import { ProductModel } from "../models/ProductModel";
import { baseUrl } from "../utils/constants";
export default class ProductService {
    static async getAllProducts():Promise<ProductModel[]>{
        const data = await fetch(`${baseUrl}/product`,{
          method:"GET",
          headers:{
              "Content-Type":"application/json",
              "Authorization":`Bearer ${localStorage.getItem("token")}`
              }
      });
        const json = await data.json() as ProductModel[];
        return json;
    }
    static async getAllProductByCategory(categoryId : number) :Promise<ProductModel[]>{
        const data = await fetch(`${baseUrl}/product/${categoryId}`,{
          method:"GET",
          headers:{
              "Content-Type":"application/json",
              "Authorization":`Bearer ${localStorage.getItem("token")}`
              }
      });
        const json = await data.json() as ProductModel[];
        return json;
    }
    static async addProduct(formData: FormData) {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No token found");
      }
      const decodedToken: any = jwtDecode(token);
      const userId = decodedToken?.id;
      if (!userId) {
        throw new Error("Invalid token structure");
      }
      return await fetch(`${baseUrl}/product/create`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
    }
    static async updateProduct(id:number,formData:FormData){
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("No token found");
        }
    const decodedToken: any = jwtDecode(token);
    const userId = decodedToken?.id;
    if (!userId) {
      throw new Error("Invalid token structure");
    }
       return await fetch(`${baseUrl}/product/update/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    }
    static async deleteProduct(id:number){
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("No token found");
        }
        const res = await fetch(`${baseUrl}/delete/${id}`,{
            method:"DELETE",
            headers:{
            "Content-type":"application/json",
            Authorization:`Bearer ${token}`
            }
        });
       return await res.json();
    }
}