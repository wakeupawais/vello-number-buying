import { shadowInputStyles } from '@/styles/styledComponentCss'
import React from 'react'
import styled from 'styled-components'
import NumericInput from './NumericInput'

type GlobalFiltersProps = {
  filter: string,
  setFilter: Function,
}

const GlobalFilters = ({
  filter,
  setFilter,
}: GlobalFiltersProps) => {

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setFilter(value)
  }

  return (
    <StyledInput
      type="text" 
      value={filter || ""}
      onChange={onChangeHandler}  
      placeholder='Search Phone Number'
      // className='text-black'
    />
  )
}

const StyledInput = styled(NumericInput)`
  ${shadowInputStyles}
  width: 100%;

  padding-block: 8px;
  padding-inline: 10px;
  font-size: var(--fs-sm);
  border-radius: var(--border-radius);

  &:focus {
    background-color: var(--primary-color);
  }

  &::placeholder {
    color: white;
  }
`

export default GlobalFilters