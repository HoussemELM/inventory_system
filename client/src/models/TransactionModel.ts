import { ProductModel } from "./ProductModel";

export interface TransactionModel {
    id: string;
    date: Date;
    totalPrice: number;
    items: ProductModel[];
    type: true | false;
  }
  