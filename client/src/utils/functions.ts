export function getAllDaysInMonth(year: number, month: number): number[] {
    const days: number[] = [];
    const lastDay = new Date(year, month, 0).getDate(); 
    for (let day = 1; day <= lastDay; day++) {
      days.push(day);
    }
    return days;
  }
  