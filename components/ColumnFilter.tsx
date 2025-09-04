import { shadowInputStyles } from "@/styles/styledComponentCss"
import { StartDateEndDateObject } from "@/types/global";
import { ChangeEvent, MutableRefObject, useEffect, useState } from "react";
import styled from "styled-components"

type ColumnFilterProps = {
  setFilter: (columnId: string, updater: any) => void,
  type?: string,
  placeholder?: string,
  ref: MutableRefObject<HTMLInputElement | null>,
  startDateRef: MutableRefObject<HTMLInputElement | null>,
  endDateRef: MutableRefObject<HTMLInputElement | null>,
  filterName: "startDate" | "endDate"
}

/**
 * Component handles filtering for startDate and endDate used in table
 * @param param0 Accept Column Filter Props
 * @returns ReactNode
 */
export default function ColumnFilter ({
  setFilter,
  type="text",
  placeholder="",
  ref,
  startDateRef,
  endDateRef,
  filterName
}: ColumnFilterProps) {

  const [filterValue, setFilterValue] = useState("")

  let obj: StartDateEndDateObject = {
    endDate: "",
    startDate: "",
  };

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    
    debugger;

    if(filterName === "startDate") {
      obj.startDate = e.target.value;
      obj.endDate = endDateRef?.current?.value;
    }

    if(filterName === "endDate") {
      obj.endDate = e.target.value;
      obj.startDate = startDateRef?.current?.value;
    }


    setFilterValue(e.target.value)
    setFilter('dateCreated', obj);
  }
  

  return (
    <StyledInput 
      type={type} 
      ref={ref}
      onChange={onChangeHandler}  
      placeholder={placeholder}
      value={filterValue}
      contentValue={placeholder}
    />
  )
}

type StyledInputProps = {
  contentValue?: string | null,
  inputValue?: string,
}


const StyledInput = styled.input<StyledInputProps>`
  ${shadowInputStyles};
  position: relative;

  padding-block: 8px;
  padding-inline: 10px;
  font-size: var(--fs-sm);
  border-radius: var(--border-radius);
  cursor: pointer;

  &::after {
    content: ${props => {
      if (props.value) { return "none" }
      if (props.contentValue) { return `"${props.contentValue}"` }
      return "none";
    }};
    position: absolute;
    inset: 0;
    background-color: black;
    padding-top: 8px;
    padding-left: 10px;
    pointer-events: none;
    cursor: pointer;
  }

  &:focus {
    background-color: var(--primary-color);

    &::after {
      content: none;
    }
  }

  &::placeholder {
    color: white;
  }
`