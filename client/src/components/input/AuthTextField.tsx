import { IconType } from "react-icons";
import "./AuthTextField.scss";

interface AuthTextFieldProps {
  label: string;
  type: string;
  Icon: IconType;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}

const AuthTextField = ({ label, type, Icon, onChange }: AuthTextFieldProps) => {
  return (
    <div className="auth_text_field">
      <span className="icon">
        <Icon size={21} />
      </span>
      <input onChange={onChange} type={type} placeholder={label} />
    </div>
  );
};

export default AuthTextField;
