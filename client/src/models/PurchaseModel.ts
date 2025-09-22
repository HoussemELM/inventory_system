import { ProductModel } from "./ProductModel";

export interface PurchaseModel{
    id:string;
    purchaseDate:Date;
    totalPrice: number;
    purchaseItems:ProductModel[]
}