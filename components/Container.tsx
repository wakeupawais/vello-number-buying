import React, { ReactNode } from 'react'
import { containerStyles as styles } from '../constants/style';
import { ContainerProps } from '../types/component';

const Container = ({
  children,
  containerStyles
}: ContainerProps) => {
  return (
    <div className={`${styles.container} ${containerStyles}`}>
      {children}
    </div>
  )
}

export default Container