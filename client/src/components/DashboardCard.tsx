import "./DashboardCard.scss";
import { DashboardCardModel } from '../models/DashboardCardMode';
import { CircularProgressbar } from 'react-circular-progressbar';
const DashboardCard = ({data}:{data:DashboardCardModel}) => {
  
  return (
    <div className='dashboard__card'>
      <header><span className="title">{data.title}</span>
        <span className="percentage">
          <CircularProgressbar value={data.percentage} text={`${data.percentage.toFixed(1)}%`}/>
          <div className="text">{`${data.percentage.toFixed(1)}%`}</div>
          </span>
      </header>
      <h2 className="total">{data.total>=1000000?`${data.total/1000000} M`:data.total>=1000?`${data.total/1000} K`:data.total}</h2>
      <footer>
        <p>vs Last day</p>
        <span className='last_month_total'>{data.lastDayTotal>=1000000?`${data.lastDayTotal/1000000} M`:data.lastDayTotal>=1000?`${data.lastDayTotal/1000} K`:data.lastDayTotal}</span>
      </footer> 
    </div>
  )
}

export default DashboardCard
