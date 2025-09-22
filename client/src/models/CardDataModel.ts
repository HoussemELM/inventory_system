import { IconType } from "react-icons";
export default interface CardDataModel{
    title:string;
    color:{
        background:string;
        boxShadow:string;
    },
    barValue:number;
    value:number;
    icon:IconType;
    series:{name:string;data:number[];}[];
}