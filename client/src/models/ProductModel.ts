export interface ProductModel{
    id: number;
    name: string;
    price: number;
    categoryid:number;
    quantity?:number;
    imageurl:string;
    codebar?:string;
}