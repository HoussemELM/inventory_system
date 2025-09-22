import { ProductModel } from "./ProductModel";

export interface SaleModel{
    id:string;
    saleDate:Date;
    totalPrice: number;
    userid:number;
    saleItems:ProductModel[]
}