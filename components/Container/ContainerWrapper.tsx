import React from 'react'
import styled from 'styled-components'

const ContainerWrapper = styled.div`
  width: 90%;
  margin: 0 auto;
  max-width: 1200px;
  height: inherit;

  @media(min-width: ${props => props.theme?.breakpoints?.md}) {
    width: 90%;
  }

  @media(min-width: ${props => props.theme?.breakpoints?.lg}) {
    width: 90%;
  }

  @media(min-width: ${props => props.theme?.breakpoints?.xl}) {
    width: min(90%, 1000px);
  }
`

export default ContainerWrapper