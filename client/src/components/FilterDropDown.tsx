import { CategoryModel } from '../models/CategoryModel';
import './FilterDropDown.scss'; 

const FilterDropDown = ({categories,setSelected}:{categories:CategoryModel[],setSelected:(n:CategoryModel | null)=>void}) => {

  return (
    <select onChange={(e)=>e.target.value.length===0?setSelected(null):setSelected(categories.find((c)=>c.id==Number(e.target.value))!)} className="filter-dropdown" title="Select a filter" name="" id="">
      <option value="">All</option>
      {categories.map((e)=>{
        return (
          <option key={e.id} value={e.id}>{e.name}</option>
          );
      })}
    </select>
  );
};

export default FilterDropDown;
