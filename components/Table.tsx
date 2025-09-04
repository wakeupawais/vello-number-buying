/* eslint-disable react/jsx-key */
import React, { MutableRefObject, useRef, useState } from "react";
import styled from "styled-components";
import { useTable, usePagination, useRowSelect, Row, useGlobalFilter, useFilters } from "react-table";
import { CircleLoader, ClipLoader } from "react-spinners";
import { MdNavigateNext, MdNavigateBefore, MdLastPage, MdFirstPage } from "react-icons/md"
import { IconType } from "react-icons";
import NumericInput from "./NumericInput";
import { shadowInputStyles } from "@/styles/styledComponentCss";
import GlobalFilters from "./GlobalFilters";
import { customGlobalFilter, dateFilter } from "@/helpers/reactTableFilters";
import ColumnFilter from "./ColumnFilter";


const IndeterminateCheckbox = React.forwardRef<any>(
  ({ indeterminate, ...rest }: any, ref) => {
    const defaultRef = React.useRef();
    const resolvedRef = ref || defaultRef;

    React.useEffect(() => {
      if (resolvedRef != null && typeof resolvedRef !== "function") {
        resolvedRef.current.indeterminate = indeterminate;
      }
    }, [resolvedRef, indeterminate]);

    return (
      <>
        <input type="checkbox" ref={resolvedRef} {...rest} />
      </>
    );
  }
);

IndeterminateCheckbox.displayName = "IndeterminateCheckbox";


type TableProps = {
  columns: {
    Header: string;
    accessor: string;
  }[];
  data: [];
  fetchData: ({
    pageSize,
    pageIndex,
  }: {
    pageSize: any;
    pageIndex: any;
  }) => void;
  loading: boolean;
  pageCount: number;
  hasCheckBox: boolean;
  selectNums?: ({ selectedFlatRows }: { selectedFlatRows: any }) => void;

  /**
   * Column Id for filtering header column
  **/
  columnId?: string,

  setTableData: Function,
};

// Let's add a fetchData method to our Table component that will be used to fetch
// new data when pagination state changes
// We can also add a loading state to let our table know it's loading new data
export default function Table({
  columns,
  data,
  fetchData,
  loading,
  pageCount: controlledPageCount,
  hasCheckBox,
  selectNums,
  columnId,
}: TableProps) {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    canPreviousPage,
    canNextPage,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    selectedFlatRows,
    setGlobalFilter,
    setFilter,
    // Get the state from the instance
    state: { pageIndex, pageSize, selectedRowIds, globalFilter, filters },
  } = useTable(
    {
      columns,
      data,
      globalFilter: customGlobalFilter,
      initialState: {
        hiddenColumns: ["dateCreated"],
      }
    },
    useFilters,
    useGlobalFilter,
    usePagination,
    useRowSelect,
    (hooks) => {
      if (hasCheckBox) {
        hooks.visibleColumns.push((columns) => [
          // Let's make a column for selection
          {
            id: "selection",
            // The header can use the table's getToggleAllRowsSelectedProps method
            // to render a checkbox
            Header: ({ getToggleAllPageRowsSelectedProps }: any) => (
              <div>
                <IndeterminateCheckbox
                  {...getToggleAllPageRowsSelectedProps()}
                />
              </div>
            ),
            // The cell can use the individual row's getToggleRowSelectedProps method
            // to the render a checkbox
            Cell: ({ row }: any) => (
              <div>
                <IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />
              </div>
            ),
          },
          ...columns,
        ]);
      }
    }
  );
  console.log(filters, "Filters");
  
  const [search, setSearch] = useState<string | undefined>('');

  const startDateRef = useRef<HTMLInputElement>(null)
  const endDateRef = useRef<HTMLInputElement>(null)

  // Listen for changes in pagination and use the state to fetch our new data
  React.useEffect(() => {
    fetchData({ pageIndex, pageSize });
  }, []);

  React.useEffect(() => {
    if (selectNums) {
      selectNums({ selectedFlatRows });
    }
  }, [selectNums, selectedRowIds, selectedFlatRows]);

  
  // Render the UI for your table
  return (
    <div className="flex flex-col gap-2 items-start pt-5">

      <div className="flex flex-col gap-4 w-full">
        <div className="flex justify-between w-full">
          <GlobalFilters 
            filter={globalFilter}
            setFilter={setGlobalFilter}
          />
        </div>
        
        <div className="flex justify-between w-full">

          <div className="flex flex-col gap-1 items-start text-xs">
            <SelectInput
              className="transition"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
              }}
            // placeholder=""
            >
              {[10, 20, 30, 40, 50].map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  Show {pageSize}
                </option>
              ))}
            </SelectInput>
          </div>
          
          <div className="flex gap-2">
            <div className="flex flex-col gap-1 items-start text-xs">
              <ColumnFilter
                setFilter={setFilter}
                type="date"
                placeholder="Start Date"
                ref={startDateRef}
                endDateRef={endDateRef}
                startDateRef={startDateRef}
                filterName="startDate"
              />
            </div>
            
          
            <div className="flex flex-col gap-1 items-start text-xs">
              <ColumnFilter
                setFilter={setFilter}
                type="date"
                placeholder="End Date"
                ref={endDateRef}
                startDateRef={startDateRef}
                endDateRef={endDateRef}
                filterName="endDate"
              />
            </div>
          </div>

        </div>
      </div>

      <table {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>
                  {column.render("Header")}
                  <span>
                    {column.isSorted
                      ? column.isSortedDesc
                        ? " 🔽"
                        : " 🔼"
                      : ""}
                  </span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          <tr>
            {loading && (
              // Use our custom loading state to show a loading indicator
              <td colSpan={10000}>
                {" "}
                <ClipLoader size={15} color="white" />
              </td>
            )}
          </tr>
          {page.map((row, i) => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()}>
                {row.cells.map((cell) => {
                  return (
                    <td {...cell.getCellProps()}>{cell.render("Cell")}</td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      
      <div className="pagination">

        <div>
          <PaginationButton 
            onClick={() => gotoPage(0)} disabled={!canPreviousPage}
          >
            <CustomIcon Icon={MdFirstPage} />
          </PaginationButton>{" "}
          <PaginationButton onClick={() => previousPage()} disabled={!canPreviousPage}>
            <CustomIcon Icon={MdNavigateBefore} />
          </PaginationButton>{" "}

          

          <PaginationButton onClick={() => nextPage()} disabled={!canNextPage}>
            <CustomIcon Icon={MdNavigateNext} />
          </PaginationButton>{" "}
          <PaginationButton onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
            <CustomIcon Icon={MdLastPage} />
          </PaginationButton>{" "}
        </div>
        
        <div className="">
          <span>
            Page{" "}
            <strong>
              {pageIndex + 1} of {pageCount}
            </strong>{" "}
          </span>
          <span>
            | Go to page:{" "}
            <StyledNumericInput
              className=""
              type="number"
              min={1}
              max={pageCount}
              defaultValue={pageIndex + 1}
              // maxDigits={2}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                gotoPage(page);
              }}
            // style={{ width: "100px" }}
            />
          </span>{" "}
        </div>
      </div>
    </div>
  );
}

const SelectInput = styled.select`
  border-radius: 5px;
  box-shadow: 0px 0px 3px var(--primary-color);
  background-color: transparent;
  padding-inline: 5px;
  padding-block: 8px;
  outline: none;
  cursor: pointer;
  font-size: var(--fs-sm);

  &:focus {
    background-color: var(--primary-color);
  }

  &:hover {
    background-color: var(--primary-color);
  }
`

const PaginationButton = styled.button`
  /* background-color: gray; */
  /* border: 1px solid var(--primary-color); */
  padding-inline: 10px;
  padding-block: 5px;
  border-radius: 5px;
  cursor: pointer;
  box-shadow: 0px 0px 3px var(--primary-color);
  
  &:hover {
    background-color: var(--primary-color);
    /* color: white; */
  }
`

const StyledNumericInput = styled(NumericInput)`
  ${shadowInputStyles}
  padding-inline: 10px;
  padding-block: 5px;
  width: 50px;
  border-radius: var(--border-radius);
  font-size: var(--fs-sm);
  text-align: center;
  /* background-color: transparent;
  outline: none;
  color: white;
  box-shadow: 0px 0px 3px var(--primary-color); */
  /* border: 1px solid white; */
  /* border-color: var(--primary-color); */

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &:focus {
    background-color: var(--primary-color);
  }
`

const CustomIcon = ({Icon}: {Icon: IconType}) => {
  return (
    <Icon 
      size={20}
    />
  )
}