import { StartDateEndDateObject } from "@/types/global";
import { Row } from "react-table";

export function customGlobalFilter(rows: any[], ids: string[], filterValue: string) {
  return rows.filter((row) => {
    // return ids.some((id) => {
      const rowValue = row.values["phoneNumber"];
      return rowValue.toString().toLowerCase().startsWith(filterValue.toLowerCase());
    // });
  });
}

export function dateFilter(rows: Array<Row<any>>, id: string, filterValue: StartDateEndDateObject): Array<Row<any>> {
  return rows.filter(row => {
    debugger;
    let isValid = false;
    const rowValue = row.values[id];
    const dateValue = new Date(rowValue)
    
    if(!filterValue.endDate) {
      const startDate = new Date(filterValue.startDate ? filterValue.startDate : "");
      isValid = startDate.getTime() <= dateValue.getTime()
      return isValid;
    }

    if(!filterValue.startDate) {
      const endDate = new Date(filterValue.endDate ? filterValue.endDate : "");
      isValid = endDate.getTime() >= dateValue.getTime()
      return isValid;
    }

    const startDate = new Date(filterValue.startDate ? filterValue.startDate : "");
    const endDate = new Date(filterValue.endDate ? filterValue.endDate : "");
    isValid = startDate.getTime() <= dateValue.getTime() && endDate.getTime() >= dateValue.getTime()
    return isValid;

  });
}