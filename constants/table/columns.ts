import { dateFilter } from "@/helpers/reactTableFilters";
import { useMemo } from "react";
import { Column } from "react-table";

export const ACTIVE_PHONE_NUMBER_COLUMNS = [
  {
    Header: "Phone Number",
    accessor: "phoneNumber",
  },
  {
    Header: "Date Created",
    accessor: "dateCreated",
    // Filter: dateFilter,
    filter: dateFilter,
  },
]