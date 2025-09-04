import React, { ReactNode } from 'react'
import ContainerWrapper from './ContainerWrapper'

type ContainerProps = {
  children: ReactNode,
  className?: string,
  style?: React.CSSProperties | undefined,
}

const Container = ({
  children,
  className="",
  style,
}: ContainerProps) => {
  return (
    <ContainerWrapper className={className} style={style}>
      {children}
    </ContainerWrapper>
  )
}

export default Container