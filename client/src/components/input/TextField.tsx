import React from "react";
import "./TextField.scss"
interface TextFieldProps{
  label: string;
  value?: string;
  type: "text" | "password" | "search";
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  Icon:React.ReactNode;
}
const TextField = ({data}:{data:TextFieldProps}) => {
  const Icon = data.Icon;
  return (
    <div className="text-field">
      {Icon}
      <input type={data.type} placeholder={data.label} onChange={data.onChange} value={data.value} />
    </div>
  )
}

export default TextField
