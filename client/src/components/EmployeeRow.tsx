import { UserModel } from "../models/UserModel";
import "./EmployeeRow.scss";
const EmployeeRow = ({employee}:{employee:UserModel}) => {
  return (
    <div className="employee_row">
        <div className="data">
        <div className="circle-avatar">{employee.fullname[0]}</div>
        <span className="name">{employee.fullname}</span>
        </div>
      <span className="name">{employee.phone}</span>
    </div>
  )
}
export default EmployeeRow
